import { CONFIG } from '../config';
import { CharacterStateMachine } from './CharacterStateMachine';
import { phase1StateDefinitions } from './StateDefinitions';
import type { CharacterContext } from '../types/CharacterTypes';
import { CharacterState } from '../types/CharacterTypes';
import type { InputState } from '../types/InputTypes';
import { InputBit, isInputPressed } from '../types/InputTypes';
import type { Vec2 } from '../types/GameTypes';
import type { AttackDefinition, Box, Hitbox } from '../combat/CombatTypes';
import { DEFAULT_MOVES, getAttackFromInput } from '../combat/AttackDefinition';
import type { CharacterDefinition } from './CharacterDefinition';

const DEFAULT_CHARACTER: CharacterDefinition = {
  id: 'debug',
  name: 'Debug Fighter',
  archetype: 'Balanced',
  description: 'Default debug character used when no definition is provided.',
  health: CONFIG.DEFAULT_HEALTH,
  walkSpeed: CONFIG.WALK_SPEED,
  jumpVelocity: CONFIG.JUMP_VELOCITY,
  hurtbox: { x: 0, y: 0, width: CONFIG.CHARACTER_WIDTH, height: CONFIG.CHARACTER_HEIGHT },
  color: 0xff0000,
  moves: DEFAULT_MOVES,
};

function canStartAttackState(state: CharacterState): boolean {
  return (
    state === CharacterState.IDLE ||
    state === CharacterState.WALK_FORWARD ||
    state === CharacterState.WALK_BACKWARD ||
    state === CharacterState.CROUCH ||
    state === CharacterState.BLOCK_STAND ||
    state === CharacterState.BLOCK_CROUCH ||
    state === CharacterState.JUMP_RISE ||
    state === CharacterState.JUMP_APEX ||
    state === CharacterState.JUMP_FALL
  );
}

function isAttackState(state: CharacterState): boolean {
  return (
    state === CharacterState.ATTACK_LIGHT ||
    state === CharacterState.ATTACK_MEDIUM ||
    state === CharacterState.ATTACK_HEAVY ||
    state === CharacterState.ATTACK_KICK
  );
}

function attackToState(attack: AttackDefinition): CharacterState | undefined {
  if (attack.name.includes('Light Slash')) return CharacterState.ATTACK_LIGHT;
  if (attack.name.includes('Medium Slash')) return CharacterState.ATTACK_MEDIUM;
  if (attack.name.includes('Heavy Slash')) return CharacterState.ATTACK_HEAVY;
  if (attack.name.includes('Kick')) return CharacterState.ATTACK_KICK;
  return undefined;
}

function isBackwardInput(input: InputState, facing: 'left' | 'right'): boolean {
  const bit = facing === 'right' ? InputBit.LEFT : InputBit.RIGHT;
  return isInputPressed(input, bit);
}

function isDownInput(input: InputState): boolean {
  return isInputPressed(input, InputBit.DOWN);
}

export class Character {
  position: Vec2;
  velocity: Vec2;
  facing: 'left' | 'right';
  stateMachine: CharacterStateMachine;
  context: CharacterContext;
  definition: CharacterDefinition;
  health: number;
  maxHealth: number;
  hurtbox: Box;
  activeHitboxes: Hitbox[];
  currentAttack: AttackDefinition | null;
  attackTimer: number;
  attackHasHit: boolean;
  hitstunTimer: number;
  blockstunTimer: number;

  constructor(options: {
    x: number;
    y: number;
    facing: 'left' | 'right';
    definition?: CharacterDefinition;
  }) {
    this.position = { x: options.x, y: options.y };
    this.velocity = { x: 0, y: 0 };
    this.facing = options.facing;
    this.definition = options.definition ?? DEFAULT_CHARACTER;
    this.stateMachine = new CharacterStateMachine(CharacterState.IDLE, phase1StateDefinitions);
    this.context = {
      facing: this.facing,
      grounded: this.position.y >= CONFIG.GROUND_Y,
      stateTime: 0,
    };
    this.maxHealth = this.definition.health;
    this.health = this.maxHealth;
    this.hurtbox = this.createHurtbox();
    this.activeHitboxes = [];
    this.currentAttack = null;
    this.attackTimer = 0;
    this.attackHasHit = false;
    this.hitstunTimer = 0;
    this.blockstunTimer = 0;
  }

  get color(): number {
    return this.definition.color;
  }

  private createHurtbox(): Box {
    const width = this.definition.hurtbox.width;
    const height = this.definition.hurtbox.height;
    return {
      x: this.position.x - width / 2 + this.definition.hurtbox.x,
      y: this.position.y - height + this.definition.hurtbox.y,
      width,
      height,
    };
  }

  startAttack(attack: AttackDefinition): void {
    this.currentAttack = attack;
    this.attackTimer = 0;
    this.attackHasHit = false;
    this.activeHitboxes = [];

    const nextState = attackToState(attack);
    if (nextState !== undefined) {
      this.stateMachine.changeState(nextState, this.context, 0);
    }
  }

  takeDamage(amount: number): void {
    this.health = Math.max(0, this.health - amount);
  }

  enterHitStun(frames: number): void {
    this.hitstunTimer = frames;
    this.clearAttack();
    this.stateMachine.changeState(CharacterState.HIT_STUN, this.context, 0);
  }

  enterBlockStun(frames: number): void {
    this.blockstunTimer = frames;
    this.clearAttack();
    this.stateMachine.changeState(CharacterState.BLOCK_STUN, this.context, 0);
  }

  enterKnockdown(): void {
    this.clearAttack();
    this.stateMachine.changeState(CharacterState.KNOCKDOWN, this.context, 0);
  }

  applyPushback(amount: number, direction: 1 | -1): void {
    this.position.x += amount * direction;
  }

  isBlockingHigh(input: InputState): boolean {
    const state = this.stateMachine.currentState;
    return (
      (state === CharacterState.WALK_BACKWARD || state === CharacterState.BLOCK_STAND) &&
      isBackwardInput(input, this.facing)
    );
  }

  isBlockingLow(input: InputState): boolean {
    const state = this.stateMachine.currentState;
    return (
      (state === CharacterState.CROUCH || state === CharacterState.BLOCK_CROUCH) &&
      isBackwardInput(input, this.facing) &&
      isDownInput(input)
    );
  }

  update(input: InputState, dt: number): void {
    const frameDelta = dt / CONFIG.FRAME_TIME;

    this.context.grounded = this.position.y >= CONFIG.GROUND_Y;
    this.context.facing = this.facing;

    this.stateMachine.update(input, this.context);

    let state = this.stateMachine.currentState;

    // Apply jump impulse immediately when entering JUMP_RISE, before an
    // attack transition on the same frame can skip the JUMP_RISE switch case.
    let appliedJumpImpulseThisFrame = false;
    if (state === CharacterState.JUMP_RISE && this.stateMachine.stateTime === 0) {
      this.velocity.y = this.definition.jumpVelocity;
      this.context.grounded = false;
      appliedJumpImpulseThisFrame = true;
    }

    let startedAttackThisFrame = false;
    if (this.currentAttack === null && canStartAttackState(state)) {
      const attack = getAttackFromInput(input, state, this.definition.moves);
      if (attack !== null) {
        this.startAttack(attack);
        startedAttackThisFrame = true;
        state = this.stateMachine.currentState;
      }
    }

    if (isAttackState(state) && !startedAttackThisFrame) {
      this.advanceAttack(frameDelta);
      state = this.stateMachine.currentState;
    }

    const walkDirection = this.facing === 'right' ? 1 : -1;
    const walkSpeed = this.definition.walkSpeed;

    switch (state) {
      case CharacterState.IDLE:
      case CharacterState.KNOCKDOWN:
        this.velocity.x = 0;
        this.velocity.y = 0;
        break;
      case CharacterState.WALK_FORWARD:
        this.velocity.x = walkSpeed * walkDirection;
        this.velocity.y = 0;
        break;
      case CharacterState.WALK_BACKWARD:
      case CharacterState.BLOCK_STAND:
        this.velocity.x = -walkSpeed * walkDirection;
        this.velocity.y = 0;
        break;
      case CharacterState.CROUCH:
      case CharacterState.BLOCK_CROUCH:
        this.velocity.x = 0;
        this.velocity.y = 0;
        break;
      case CharacterState.JUMP_APEX:
      case CharacterState.JUMP_FALL:
        this.velocity.y += CONFIG.GRAVITY * frameDelta;
        break;
      case CharacterState.HIT_STUN:
        this.velocity.x = 0;
        this.velocity.y = 0;
        this.hitstunTimer -= frameDelta;
        if (this.hitstunTimer <= 0) {
          this.stateMachine.changeState(CharacterState.IDLE, this.context, input);
        }
        break;
      case CharacterState.BLOCK_STUN:
        this.velocity.x = 0;
        this.velocity.y = 0;
        this.blockstunTimer -= frameDelta;
        if (this.blockstunTimer <= 0) {
          this.stateMachine.changeState(CharacterState.IDLE, this.context, input);
        }
        break;
      case CharacterState.ATTACK_LIGHT:
      case CharacterState.ATTACK_MEDIUM:
      case CharacterState.ATTACK_HEAVY:
      case CharacterState.ATTACK_KICK:
        if (this.currentAttack?.activeUntilLanding) {
          if (!appliedJumpImpulseThisFrame) {
            this.velocity.y += CONFIG.GRAVITY * frameDelta;
          }
        } else {
          this.velocity.x = 0;
          this.velocity.y = 0;
        }
        break;
      default:
        break;
    }

    if (
      !this.context.grounded &&
      state !== CharacterState.JUMP_RISE &&
      state !== CharacterState.JUMP_APEX &&
      state !== CharacterState.JUMP_FALL &&
      !(isAttackState(state) && this.currentAttack?.activeUntilLanding)
    ) {
      this.stateMachine.changeState(CharacterState.JUMP_FALL, this.context, input);
    }

    this.position.x += this.velocity.x * frameDelta;
    this.position.y += this.velocity.y * frameDelta;

    if (this.position.y >= CONFIG.GROUND_Y) {
      this.position.y = CONFIG.GROUND_Y;
      this.velocity.y = 0;
      this.context.grounded = true;
      if (this.currentAttack?.activeUntilLanding) {
        this.clearAttack();
        this.stateMachine.changeState(CharacterState.IDLE, this.context, 0);
      }
    }

    this.hurtbox = this.createHurtbox();
  }

  private clearAttack(): void {
    this.currentAttack = null;
    this.activeHitboxes = [];
    this.attackTimer = 0;
    this.attackHasHit = false;
  }

  private advanceAttack(frameDelta: number): void {
    if (this.currentAttack === null) {
      return;
    }

    this.attackTimer += frameDelta;
    this.activeHitboxes = [];

    const attack = this.currentAttack;
    const activeStart = attack.startup;
    const activeEnd = attack.startup + attack.active;

    if (this.attackTimer >= activeStart && this.attackTimer < activeEnd) {
      const box = attack.hitbox;
      const x =
        this.position.x + (this.facing === 'right' ? box.x : -box.x - box.width);
      const y = this.position.y + box.y;
      this.activeHitboxes.push({
        x,
        y,
        width: box.width,
        height: box.height,
        damage: attack.damage,
        hitstun: attack.hitstun,
      });
    }

    const total = activeStart + attack.active + attack.recovery;
    if (this.attackTimer >= total) {
      this.clearAttack();
      this.stateMachine.changeState(CharacterState.IDLE, this.context, 0);
    }
  }
}
