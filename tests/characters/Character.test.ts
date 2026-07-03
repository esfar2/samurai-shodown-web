import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('../../src/Renderer', async () => {
  const { createMockRenderer } = await import('../mocks/RendererMock');
  return {
    Renderer: vi.fn((container: HTMLElement) => createMockRenderer(container)),
  };
});

import { Character } from '../../src/characters/Character';
import { Game } from '../../src/Game';
import { CharacterState } from '../../src/types/CharacterTypes';
import { CONFIG } from '../../src/config';
import { InputBit } from '../../src/types/InputTypes';
import {
  CROUCH_KICK,
  CROUCH_LIGHT_SLASH,
  HEAVY_SLASH,
  JUMP_KICK,
  JUMP_LIGHT_SLASH,
  KICK,
  LIGHT_SLASH,
  MEDIUM_SLASH,
} from '../../src/combat/AttackDefinition';

describe('Character', () => {
  const frameTime = CONFIG.FRAME_TIME;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('initializes at the given position and facing', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    expect(character.position).toEqual({ x: 80, y: CONFIG.GROUND_Y });
    expect(character.facing).toBe('right');
    expect(character.velocity).toEqual({ x: 0, y: 0 });
    expect(character.stateMachine.currentState).toBe(CharacterState.IDLE);
  });

  it('initializes with full health and a hurtbox', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    expect(character.health).toBe(CONFIG.DEFAULT_HEALTH);
    expect(character.hurtbox).toEqual({
      x: 80 - CONFIG.CHARACTER_WIDTH / 2,
      y: CONFIG.GROUND_Y - CONFIG.CHARACTER_HEIGHT,
      width: CONFIG.CHARACTER_WIDTH,
      height: CONFIG.CHARACTER_HEIGHT,
    });
  });

  it('IDLE keeps velocity at 0', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(0, frameTime);

    expect(character.velocity).toEqual({ x: 0, y: 0 });
    expect(character.position).toEqual({ x: 80, y: CONFIG.GROUND_Y });
  });

  it('WALK_FORWARD moves position.x forward for a right-facing character', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.RIGHT, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.WALK_FORWARD);
    expect(character.position.x).toBe(80 + CONFIG.WALK_SPEED);
    expect(character.velocity.x).toBe(CONFIG.WALK_SPEED);
  });

  it('WALK_BACKWARD moves position.x backward for a right-facing character', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.LEFT, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.WALK_BACKWARD);
    expect(character.position.x).toBe(80 - CONFIG.WALK_SPEED);
    expect(character.velocity.x).toBe(-CONFIG.WALK_SPEED);
  });

  it('CROUCH sets velocity.x to 0', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.DOWN, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.CROUCH);
    expect(character.velocity.x).toBe(0);
    expect(character.velocity.y).toBe(0);
  });

  it('jump starts with velocity.y = JUMP_VELOCITY and leaves the ground', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.UP, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.JUMP_RISE);
    expect(character.velocity.y).toBe(CONFIG.JUMP_VELOCITY);
    expect(character.position.y).toBe(CONFIG.GROUND_Y + CONFIG.JUMP_VELOCITY);
    expect(character.context.grounded).toBe(false);
  });

  it('gravity reduces upward velocity over time', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.UP, frameTime);
    expect(character.velocity.y).toBe(CONFIG.JUMP_VELOCITY);

    for (let i = 0; i < 8; i += 1) {
      character.update(0, frameTime);
    }

    expect(character.stateMachine.currentState).toBe(CharacterState.JUMP_APEX);
    expect(character.velocity.y).toBe(CONFIG.JUMP_VELOCITY + CONFIG.GRAVITY);
  });

  it('lands on GROUND_Y and returns to IDLE', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.UP, frameTime);

    let iterations = 0;
    const maxIterations = 300;
    while (
      character.stateMachine.currentState !== CharacterState.IDLE &&
      iterations < maxIterations
    ) {
      character.update(0, frameTime);
      iterations += 1;
    }

    expect(character.stateMachine.currentState).toBe(CharacterState.IDLE);
    expect(character.position.y).toBe(CONFIG.GROUND_Y);
    expect(character.velocity.y).toBe(0);
    expect(character.context.grounded).toBe(true);
  });

  it('left-facing character walks forward with LEFT input', () => {
    const character = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    character.update(InputBit.LEFT, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.WALK_FORWARD);
    expect(character.position.x).toBe(240 - CONFIG.WALK_SPEED);
    expect(character.velocity.x).toBe(-CONFIG.WALK_SPEED);
  });

  it('airborne non-jump state is forced into JUMP_FALL', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.UP, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.JUMP_RISE);

    character.update(0, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.JUMP_RISE);

    character.position.y = 50;
    character.stateMachine.changeState(CharacterState.IDLE, character.context, 0);
    character.update(0, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.JUMP_FALL);
  });

  it('pressing LIGHT_SLASH transitions to ATTACK_LIGHT', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.LIGHT_SLASH, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
    expect(character.currentAttack).toBe(LIGHT_SLASH);
  });

  it('pressing MEDIUM_SLASH transitions to ATTACK_MEDIUM', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.MEDIUM_SLASH, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_MEDIUM);
    expect(character.currentAttack).toBe(MEDIUM_SLASH);
  });

  it('pressing HEAVY_SLASH transitions to ATTACK_HEAVY', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.HEAVY_SLASH, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_HEAVY);
    expect(character.currentAttack).toBe(HEAVY_SLASH);
  });

  it('pressing KICK transitions to ATTACK_KICK', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.KICK, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_KICK);
    expect(character.currentAttack).toBe(KICK);
  });

  it('attack advances through startup, active, recovery, and returns to idle', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    // Frame 0: button press starts the attack (startup).
    character.update(InputBit.LIGHT_SLASH, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
    expect(character.activeHitboxes.length).toBe(0);

    for (let i = 0; i < LIGHT_SLASH.startup - 1; i += 1) {
      character.update(0, frameTime);
      expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
      expect(character.activeHitboxes.length).toBe(0);
    }

    for (let i = 0; i < LIGHT_SLASH.active; i += 1) {
      character.update(0, frameTime);
      expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
      expect(character.activeHitboxes.length).toBe(1);
    }

    for (let i = 0; i < LIGHT_SLASH.recovery; i += 1) {
      character.update(0, frameTime);
      expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
      expect(character.activeHitboxes.length).toBe(0);
    }

    character.update(0, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.IDLE);
    expect(character.currentAttack).toBeNull();
  });

  it('active frames produce a hitbox with damage and hitstun', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.startAttack(LIGHT_SLASH);
    for (let i = 0; i < LIGHT_SLASH.startup; i += 1) {
      character.update(0, frameTime);
    }

    expect(character.activeHitboxes.length).toBe(1);
    expect(character.activeHitboxes[0].damage).toBe(LIGHT_SLASH.damage);
    expect(character.activeHitboxes[0].hitstun).toBe(LIGHT_SLASH.hitstun);
  });

  it('takeDamage reduces health and clamps at 0', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.takeDamage(25);
    expect(character.health).toBe(CONFIG.DEFAULT_HEALTH - 25);

    character.takeDamage(200);
    expect(character.health).toBe(0);
  });

  it('defender exits HIT_STUN after hitstun frames', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.enterHitStun(5);
    expect(character.stateMachine.currentState).toBe(CharacterState.HIT_STUN);

    for (let i = 0; i < 5; i += 1) {
      expect(character.stateMachine.currentState).toBe(CharacterState.HIT_STUN);
      character.update(0, frameTime);
    }

    expect(character.stateMachine.currentState).toBe(CharacterState.IDLE);
  });

  it('cannot start an attack while in HIT_STUN', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.enterHitStun(5);
    character.update(InputBit.LIGHT_SLASH, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.HIT_STUN);
    expect(character.currentAttack).toBeNull();
  });

  it('cancels a mid-attack and allows a new attack after hitstun ends', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    // Start a light slash; move into the active frames so an attack is in progress.
    character.update(InputBit.LIGHT_SLASH, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
    expect(character.currentAttack).not.toBeNull();

    // Take a hit mid-attack and enter hitstun.
    character.enterHitStun(5);
    expect(character.stateMachine.currentState).toBe(CharacterState.HIT_STUN);
    expect(character.currentAttack).toBeNull();
    expect(character.activeHitboxes).toEqual([]);
    expect(character.attackTimer).toBe(0);
    expect(character.attackHasHit).toBe(false);

    // Wait for hitstun to expire and return to IDLE.
    for (let i = 0; i < 5; i += 1) {
      expect(character.stateMachine.currentState).toBe(CharacterState.HIT_STUN);
      character.update(0, frameTime);
    }

    expect(character.stateMachine.currentState).toBe(CharacterState.IDLE);

    // A fresh attack input should now start a new attack.
    character.update(InputBit.MEDIUM_SLASH, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_MEDIUM);
    expect(character.currentAttack).toBe(MEDIUM_SLASH);
  });

  it('pressing LIGHT_SLASH while CROUCH starts a crouch attack', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.DOWN, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.CROUCH);

    character.update(InputBit.DOWN | InputBit.LIGHT_SLASH, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
    expect(character.currentAttack).toBe(CROUCH_LIGHT_SLASH);
    expect(character.currentAttack?.hitbox).toEqual({
      x: 14,
      y: -20,
      width: 22,
      height: 12,
    });
  });

  it('pressing KICK while CROUCH starts a crouch kick', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.DOWN, frameTime);
    character.update(InputBit.DOWN | InputBit.KICK, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_KICK);
    expect(character.currentAttack).toBe(CROUCH_KICK);
  });

  it('pressing LIGHT_SLASH while jumping starts a jump attack', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.UP, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.JUMP_RISE);

    character.update(InputBit.UP | InputBit.LIGHT_SLASH, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
    expect(character.currentAttack).toBe(JUMP_LIGHT_SLASH);
    expect(character.currentAttack?.activeUntilLanding).toBe(true);
  });

  it('pressing KICK while falling starts a jump kick', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.UP, frameTime);
    // Move into the falling portion of the jump.
    while (character.stateMachine.currentState !== CharacterState.JUMP_FALL) {
      character.update(0, frameTime);
    }

    character.update(InputBit.KICK, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_KICK);
    expect(character.currentAttack).toBe(JUMP_KICK);
  });

  it('jump attack stays active while airborne and clears on landing', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.UP | InputBit.LIGHT_SLASH, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
    expect(character.currentAttack).toBe(JUMP_LIGHT_SLASH);

    // Wait past startup; the jump attack should remain active every frame.
    for (let i = 0; i < JUMP_LIGHT_SLASH.startup; i += 1) {
      character.update(0, frameTime);
    }
    expect(character.activeHitboxes.length).toBe(1);

    // Continue updating until landing.
    let iterations = 0;
    const maxIterations = 300;
    while (
      character.stateMachine.currentState !== CharacterState.IDLE &&
      iterations < maxIterations
    ) {
      character.update(0, frameTime);
      iterations += 1;
    }

    expect(character.stateMachine.currentState).toBe(CharacterState.IDLE);
    expect(character.currentAttack).toBeNull();
    expect(character.activeHitboxes).toEqual([]);
    expect(character.position.y).toBe(CONFIG.GROUND_Y);
  });

  it('jump attack preserves jump momentum and does not zero velocity', () => {
    const character = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });

    character.update(InputBit.UP | InputBit.KICK, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_KICK);
    expect(character.currentAttack).toBe(JUMP_KICK);
    expect(character.velocity.y).toBe(CONFIG.JUMP_VELOCITY);
  });

  it('two-character setup in Game.ts can be created without errors', () => {
    const container = document.createElement('div');

    expect(() => new Game(container)).not.toThrow();
  });
});
