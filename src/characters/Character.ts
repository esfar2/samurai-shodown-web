import { CONFIG } from '../config';
import { CharacterStateMachine } from './CharacterStateMachine';
import { phase1StateDefinitions } from './StateDefinitions';
import type { CharacterContext } from '../types/CharacterTypes';
import { CharacterState } from '../types/CharacterTypes';
import type { InputState } from '../types/InputTypes';
import type { Vec2 } from '../types/GameTypes';
import type { AttackDefinition, Box, Hitbox } from '../combat/CombatTypes';
import { getAttackFromInput } from '../combat/AttackDefinition';

function canStartAttackState(state: CharacterState): boolean {
  return (
    state === CharacterState.IDLE ||
    state === CharacterState.WALK_FORWARD ||
    state === CharacterState.WALK_BACKWARD ||
    state === CharacterState.CROUCH ||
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

export class Character {
  position: Vec2;
  velocity: Vec2;
  facing: 'left' | 'right';
  stateMachine: CharacterStateMachine;
  context: CharacterContext;
  health: number;
  hurtbox: Box;
  activeHitboxes: Hitbox[];
  currentAttack: AttackDefinition | null;
  attackTimer: number;
  attackHasHit: boolean;
  hitstunTimer: number;

  constructor(options: { x: number; y: number; facing: 'left' | 'right' }) {
    this.position = { x: options.x, y: options.y };
    this.velocity = { x: 0, y: 0 };
    this.facing = options.facing;
    this.stateMachine = new CharacterStateMachine(CharacterState.IDLE, phase1StateDefinitions);
    this.context = {
      facing: this.facing,
      grounded: this.position.y >= CONFIG.GROUND_Y,
      stateTime: 0,
    };
    this.health = CONFIG.DEFAULT_HEALTH;
    this.hurtbox = this.createHurtbox();
    this.activeHitboxes = [];
    this.currentAttack = null;
    this.attackTimer = 0;
    this.attackHasHit = false;
    this.hitstunTimer = 0;
  }

  private createHurtbox(): Box {
    return {
      x: this.position.x - CONFIG.CHARACTER_WIDTH / 2,
      y: this.position.y - CONFIG.CHARACTER_HEIGHT,
      width: CONFIG.CHARACTER_WIDTH,
      height: CONFIG.CHARACTER_HEIGHT,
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
    this.currentAttack = null;
    this.activeHitboxes = [];
    this.attackTimer = 0;
    this.attackHasHit = false;
    this.stateMachine.changeState(CharacterState.HIT_STUN, this.context, 0);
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
      this.velocity.y = CONFIG.JUMP_VELOCITY;
      this.context.grounded = false;
      appliedJumpImpulseThisFrame = true;
    }

    let startedAttackThisFrame = false;
    if (this.currentAttack === null && canStartAttackState(state)) {
      const attack = getAttackFromInput(input, state);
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

    switch (state) {
      case CharacterState.IDLE:
      case CharacterState.KNOCKDOWN:
        this.velocity.x = 0;
        this.velocity.y = 0;
        break;
      case CharacterState.WALK_FORWARD:
        this.velocity.x = CONFIG.WALK_SPEED * (this.facing === 'right' ? 1 : -1);
        this.velocity.y = 0;
        break;
      case CharacterState.WALK_BACKWARD:
        this.velocity.x = -CONFIG.WALK_SPEED * (this.facing === 'right' ? 1 : -1);
        this.velocity.y = 0;
        break;
      case CharacterState.CROUCH:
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
        this.currentAttack = null;
        this.activeHitboxes = [];
        this.attackTimer = 0;
        this.attackHasHit = false;
        this.stateMachine.changeState(CharacterState.IDLE, this.context, 0);
      }
    }

    this.hurtbox = this.createHurtbox();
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
      this.currentAttack = null;
      this.activeHitboxes = [];
      this.attackTimer = 0;
      this.attackHasHit = false;
      this.stateMachine.changeState(CharacterState.IDLE, this.context, 0);
    }
  }
}
