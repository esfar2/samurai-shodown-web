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
import { HAOHMARU } from '../../src/characters/definitions/Haohmaru';
import { NAKORURU } from '../../src/characters/definitions/Nakoruru';

const HAOHMARU_LIGHT_SLASH = HAOHMARU.moves.lightSlash;
const HAOHMARU_MEDIUM_SLASH = HAOHMARU.moves.mediumSlash;
const HAOHMARU_HEAVY_SLASH = HAOHMARU.moves.heavySlash;
const HAOHMARU_KICK = HAOHMARU.moves.kick;
const HAOHMARU_CROUCH_LIGHT_SLASH = HAOHMARU.moves.crouchLightSlash;
const HAOHMARU_CROUCH_KICK = HAOHMARU.moves.crouchKick;
const HAOHMARU_JUMP_LIGHT_SLASH = HAOHMARU.moves.jumpLightSlash;
const HAOHMARU_JUMP_KICK = HAOHMARU.moves.jumpKick;

describe('Character', () => {
  const frameTime = CONFIG.FRAME_TIME;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('initializes at the given position and facing', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    expect(character.position).toEqual({ x: 80, y: CONFIG.GROUND_Y });
    expect(character.facing).toBe('right');
    expect(character.velocity).toEqual({ x: 0, y: 0 });
    expect(character.stateMachine.currentState).toBe(CharacterState.IDLE);
  });

  it('initializes with definition health, hurtbox, and color', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    expect(character.health).toBe(HAOHMARU.health);
    expect(character.maxHealth).toBe(HAOHMARU.health);
    expect(character.hurtbox).toEqual({
      x: 80 - HAOHMARU.hurtbox.width / 2,
      y: CONFIG.GROUND_Y - HAOHMARU.hurtbox.height,
      width: HAOHMARU.hurtbox.width,
      height: HAOHMARU.hurtbox.height,
    });
    expect(character.color).toBe(HAOHMARU.color);
  });

  it('uses definition walk speed', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: NAKORURU,
    });

    character.update(InputBit.RIGHT, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.WALK_FORWARD);
    expect(character.position.x).toBe(80 + NAKORURU.walkSpeed);
    expect(character.velocity.x).toBe(NAKORURU.walkSpeed);
  });

  it('uses definition jump velocity', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: NAKORURU,
    });

    character.update(InputBit.UP, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.JUMP_RISE);
    expect(character.velocity.y).toBe(NAKORURU.jumpVelocity);
  });

  it('uses definition attack data', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: NAKORURU,
    });

    character.update(InputBit.HEAVY_SLASH, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_HEAVY);
    expect(character.currentAttack).toBe(NAKORURU.moves.heavySlash);
    expect(character.currentAttack?.damage).toBeLessThan(HAOHMARU_HEAVY_SLASH.damage);
    expect(character.currentAttack?.startup).toBeLessThan(HAOHMARU_HEAVY_SLASH.startup);
  });

  it('IDLE keeps velocity at 0', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(0, frameTime);

    expect(character.velocity).toEqual({ x: 0, y: 0 });
    expect(character.position).toEqual({ x: 80, y: CONFIG.GROUND_Y });
  });

  it('WALK_FORWARD moves position.x forward for a right-facing character', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.RIGHT, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.WALK_FORWARD);
    expect(character.position.x).toBe(80 + HAOHMARU.walkSpeed);
    expect(character.velocity.x).toBe(HAOHMARU.walkSpeed);
  });

  it('WALK_BACKWARD moves position.x backward for a right-facing character', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.LEFT, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.WALK_BACKWARD);
    expect(character.position.x).toBe(80 - HAOHMARU.walkSpeed);
    expect(character.velocity.x).toBe(-HAOHMARU.walkSpeed);
  });

  it('CROUCH sets velocity.x to 0', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.DOWN, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.CROUCH);
    expect(character.velocity.x).toBe(0);
    expect(character.velocity.y).toBe(0);
  });

  it('jump starts with velocity.y = definition jump velocity and leaves the ground', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.UP, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.JUMP_RISE);
    expect(character.velocity.y).toBe(HAOHMARU.jumpVelocity);
    expect(character.position.y).toBe(CONFIG.GROUND_Y + HAOHMARU.jumpVelocity);
    expect(character.context.grounded).toBe(false);
  });

  it('gravity reduces upward velocity over time', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.UP, frameTime);
    expect(character.velocity.y).toBe(HAOHMARU.jumpVelocity);

    for (let i = 0; i < 8; i += 1) {
      character.update(0, frameTime);
    }

    expect(character.stateMachine.currentState).toBe(CharacterState.JUMP_APEX);
    expect(character.velocity.y).toBe(HAOHMARU.jumpVelocity + CONFIG.GRAVITY);
  });

  it('lands on GROUND_Y and returns to IDLE', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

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
    const character = new Character({
      x: 240,
      y: CONFIG.GROUND_Y,
      facing: 'left',
      definition: HAOHMARU,
    });

    character.update(InputBit.LEFT, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.WALK_FORWARD);
    expect(character.position.x).toBe(240 - HAOHMARU.walkSpeed);
    expect(character.velocity.x).toBe(-HAOHMARU.walkSpeed);
  });

  it('airborne non-jump state is forced into JUMP_FALL', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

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
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.LIGHT_SLASH, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
    expect(character.currentAttack).toBe(HAOHMARU_LIGHT_SLASH);
  });

  it('pressing MEDIUM_SLASH transitions to ATTACK_MEDIUM', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.MEDIUM_SLASH, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_MEDIUM);
    expect(character.currentAttack).toBe(HAOHMARU_MEDIUM_SLASH);
  });

  it('pressing HEAVY_SLASH transitions to ATTACK_HEAVY', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.HEAVY_SLASH, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_HEAVY);
    expect(character.currentAttack).toBe(HAOHMARU_HEAVY_SLASH);
  });

  it('pressing KICK transitions to ATTACK_KICK', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.KICK, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_KICK);
    expect(character.currentAttack).toBe(HAOHMARU_KICK);
  });

  it('attack advances through startup, active, recovery, and returns to idle', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    // Frame 0: button press starts the attack (startup).
    character.update(InputBit.LIGHT_SLASH, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
    expect(character.activeHitboxes.length).toBe(0);

    for (let i = 0; i < HAOHMARU_LIGHT_SLASH.startup - 1; i += 1) {
      character.update(0, frameTime);
      expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
      expect(character.activeHitboxes.length).toBe(0);
    }

    for (let i = 0; i < HAOHMARU_LIGHT_SLASH.active; i += 1) {
      character.update(0, frameTime);
      expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
      expect(character.activeHitboxes.length).toBe(1);
    }

    for (let i = 0; i < HAOHMARU_LIGHT_SLASH.recovery; i += 1) {
      character.update(0, frameTime);
      expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
      expect(character.activeHitboxes.length).toBe(0);
    }

    character.update(0, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.IDLE);
    expect(character.currentAttack).toBeNull();
  });

  it('active frames produce a hitbox with damage and hitstun', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.startAttack(HAOHMARU_LIGHT_SLASH);
    for (let i = 0; i < HAOHMARU_LIGHT_SLASH.startup; i += 1) {
      character.update(0, frameTime);
    }

    expect(character.activeHitboxes.length).toBe(1);
    expect(character.activeHitboxes[0].damage).toBe(HAOHMARU_LIGHT_SLASH.damage);
    expect(character.activeHitboxes[0].hitstun).toBe(HAOHMARU_LIGHT_SLASH.hitstun);
  });

  it('takeDamage reduces health and clamps at 0', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.takeDamage(25);
    expect(character.health).toBe(HAOHMARU.health - 25);

    character.takeDamage(200);
    expect(character.health).toBe(0);
  });

  it('defender exits HIT_STUN after hitstun frames', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.enterHitStun(5);
    expect(character.stateMachine.currentState).toBe(CharacterState.HIT_STUN);

    for (let i = 0; i < 5; i += 1) {
      expect(character.stateMachine.currentState).toBe(CharacterState.HIT_STUN);
      character.update(0, frameTime);
    }

    expect(character.stateMachine.currentState).toBe(CharacterState.IDLE);
  });

  it('cannot start an attack while in HIT_STUN', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.enterHitStun(5);
    character.update(InputBit.LIGHT_SLASH, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.HIT_STUN);
    expect(character.currentAttack).toBeNull();
  });

  it('cancels a mid-attack and allows a new attack after hitstun ends', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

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
    expect(character.currentAttack).toBe(HAOHMARU_MEDIUM_SLASH);
  });

  it('pressing LIGHT_SLASH while CROUCH starts a crouch attack', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.DOWN, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.CROUCH);

    character.update(InputBit.DOWN | InputBit.LIGHT_SLASH, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
    expect(character.currentAttack).toBe(HAOHMARU_CROUCH_LIGHT_SLASH);
    expect(character.currentAttack?.hitbox).toEqual({
      x: 14,
      y: -20,
      width: 26,
      height: 12,
    });
  });

  it('pressing KICK while CROUCH starts a crouch kick', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.DOWN, frameTime);
    character.update(InputBit.DOWN | InputBit.KICK, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_KICK);
    expect(character.currentAttack).toBe(HAOHMARU_CROUCH_KICK);
  });

  it('pressing LIGHT_SLASH while jumping starts a jump attack', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.UP, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.JUMP_RISE);

    character.update(InputBit.UP | InputBit.LIGHT_SLASH, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
    expect(character.currentAttack).toBe(HAOHMARU_JUMP_LIGHT_SLASH);
    expect(character.currentAttack?.activeUntilLanding).toBe(true);
  });

  it('pressing KICK while falling starts a jump kick', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.UP, frameTime);
    // Move into the falling portion of the jump.
    while (character.stateMachine.currentState !== CharacterState.JUMP_FALL) {
      character.update(0, frameTime);
    }

    character.update(InputBit.KICK, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_KICK);
    expect(character.currentAttack).toBe(HAOHMARU_JUMP_KICK);
  });

  it('jump attack stays active while airborne and clears on landing', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.UP | InputBit.LIGHT_SLASH, frameTime);
    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_LIGHT);
    expect(character.currentAttack).toBe(HAOHMARU_JUMP_LIGHT_SLASH);

    // Wait past startup; the jump attack should remain active every frame.
    for (let i = 0; i < HAOHMARU_JUMP_LIGHT_SLASH.startup; i += 1) {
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
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.UP | InputBit.KICK, frameTime);

    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_KICK);
    expect(character.currentAttack).toBe(HAOHMARU_JUMP_KICK);
    expect(character.velocity.y).toBe(HAOHMARU.jumpVelocity);
  });

  it('starts a special move when a command motion and button are input', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.DOWN, frameTime);
    character.update(InputBit.DOWN | InputBit.RIGHT, frameTime);
    character.update(InputBit.RIGHT, frameTime);
    character.update(InputBit.RIGHT | InputBit.HEAVY_SLASH, frameTime);

    expect(character.currentAttack?.name).toBe('Cyclone Slash (Heavy)');
    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_SPECIAL);
  });

  it('does not start a special move when the button is held from before the motion', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.HEAVY_SLASH, frameTime);
    character.update(InputBit.DOWN | InputBit.HEAVY_SLASH, frameTime);
    character.update(InputBit.DOWN | InputBit.RIGHT | InputBit.HEAVY_SLASH, frameTime);
    character.update(InputBit.RIGHT | InputBit.HEAVY_SLASH, frameTime);

    expect(character.currentAttack?.name).not.toBe('Cyclone Slash (Heavy)');
  });

  it('falls back to a normal attack when no special move command matches', () => {
    const character = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.update(InputBit.HEAVY_SLASH, frameTime);

    expect(character.currentAttack?.name).toBe('Haohmaru Heavy Slash');
    expect(character.stateMachine.currentState).toBe(CharacterState.ATTACK_HEAVY);
  });

  it('two-character setup in Game.ts can be created without errors', () => {
    const container = document.createElement('div');

    expect(() => new Game(container)).not.toThrow();
  });
});
