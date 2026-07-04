import { describe, it, expect, vi, beforeEach } from 'vitest';

import { Character } from '../../src/characters/Character';
import { CollisionSystem } from '../../src/combat/CollisionSystem';
import { LIGHT_SLASH } from '../../src/combat/AttackDefinition';
import { CharacterState } from '../../src/types/CharacterTypes';
import { InputBit } from '../../src/types/InputTypes';
import { CONFIG } from '../../src/config';

describe('CollisionSystem', () => {
  const frameTime = CONFIG.FRAME_TIME;

  let collisionSystem: CollisionSystem;

  beforeEach(() => {
    collisionSystem = new CollisionSystem();
  });

  function advanceToActive(character: Character): void {
    for (let i = 0; i < LIGHT_SLASH.startup; i += 1) {
      character.update(0, frameTime);
    }
  }

  it('detects a hit when hitbox overlaps hurtbox', () => {
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    attacker.startAttack(LIGHT_SLASH);
    advanceToActive(attacker);

    expect(attacker.activeHitboxes.length).toBeGreaterThan(0);

    collisionSystem.check(attacker, defender);

    expect(defender.health).toBe(CONFIG.DEFAULT_HEALTH - LIGHT_SLASH.damage);
    expect(defender.stateMachine.currentState).toBe(CharacterState.HIT_STUN);
  });

  it('deals damage on hit', () => {
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    attacker.startAttack(LIGHT_SLASH);
    advanceToActive(attacker);

    const previousHealth = defender.health;
    collisionSystem.check(attacker, defender);

    expect(defender.health).toBe(previousHealth - LIGHT_SLASH.damage);
  });

  it('puts defender into HIT_STUN with the attack hitstun duration', () => {
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    attacker.startAttack(LIGHT_SLASH);
    advanceToActive(attacker);
    collisionSystem.check(attacker, defender);

    expect(defender.stateMachine.currentState).toBe(CharacterState.HIT_STUN);
    expect(defender.hitstunTimer).toBe(LIGHT_SLASH.hitstun);
  });

  it('does not hit when attack is out of range', () => {
    const attacker = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    attacker.startAttack(LIGHT_SLASH);
    advanceToActive(attacker);
    collisionSystem.check(attacker, defender);

    expect(defender.health).toBe(CONFIG.DEFAULT_HEALTH);
    expect(defender.stateMachine.currentState).not.toBe(CharacterState.HIT_STUN);
  });

  it('does not hit when defender is already in HIT_STUN', () => {
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    attacker.startAttack(LIGHT_SLASH);
    advanceToActive(attacker);

    defender.enterHitStun(10);
    const previousHealth = defender.health;

    collisionSystem.check(attacker, defender);

    expect(defender.health).toBe(previousHealth);
  });

  it('only damages once per attack active window', () => {
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    attacker.startAttack(LIGHT_SLASH);
    advanceToActive(attacker);

    collisionSystem.check(attacker, defender);
    const healthAfterFirstHit = defender.health;
    expect(attacker.attackHasHit).toBe(true);

    // Force defender out of hitstun and attempt a second hit from the same attack.
    defender.stateMachine.changeState(CharacterState.IDLE, defender.context, 0);
    defender.hitstunTimer = 0;

    collisionSystem.check(attacker, defender);

    expect(defender.health).toBe(healthAfterFirstHit);
  });

  it('allows both characters to hit each other simultaneously (trade)', () => {
    const p1 = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const p2 = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    p1.startAttack(LIGHT_SLASH);
    p2.startAttack(LIGHT_SLASH);
    advanceToActive(p1);
    advanceToActive(p2);

    expect(p1.activeHitboxes.length).toBeGreaterThan(0);
    expect(p2.activeHitboxes.length).toBeGreaterThan(0);

    const p1HealthBefore = p1.health;
    const p2HealthBefore = p2.health;

    collisionSystem.checkBoth(p1, p2);

    expect(p1.health).toBe(p1HealthBefore - LIGHT_SLASH.damage);
    expect(p2.health).toBe(p2HealthBefore - LIGHT_SLASH.damage);
    expect(p1.stateMachine.currentState).toBe(CharacterState.HIT_STUN);
    expect(p2.stateMachine.currentState).toBe(CharacterState.HIT_STUN);
    expect(p1.attackHasHit).toBe(true);
    expect(p2.attackHasHit).toBe(true);
  });

  it('triggers the onHit callback when a hit connects', () => {
    const onHit = vi.fn();
    const system = new CollisionSystem({ onHit });
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    attacker.startAttack(LIGHT_SLASH);
    advanceToActive(attacker);
    system.check(attacker, defender);

    expect(onHit).toHaveBeenCalledOnce();
    expect(onHit).toHaveBeenCalledWith(
      attacker,
      defender,
      expect.objectContaining({ x: expect.any(Number), y: expect.any(Number) }),
    );
  });

  it('triggers the onBlock callback when an attack is blocked', () => {
    const onBlock = vi.fn();
    const system = new CollisionSystem({ onBlock });
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    // Put defender into standing block by walking backward.
    defender.stateMachine.changeState(CharacterState.WALK_BACKWARD, defender.context, 0);

    attacker.startAttack(LIGHT_SLASH);
    advanceToActive(attacker);

    // Input is held backward relative to defender's facing (defender faces left, so RIGHT is back).
    system.check(attacker, defender, InputBit.RIGHT);

    expect(onBlock).toHaveBeenCalledOnce();
    expect(onBlock).toHaveBeenCalledWith(
      defender,
      expect.objectContaining({ x: expect.any(Number), y: expect.any(Number) }),
    );
  });

  it('bypasses block when the attack is unblockable', () => {
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    const unblockable = { ...LIGHT_SLASH, unblockable: true };
    attacker.startAttack(unblockable);
    advanceToActive(attacker);

    defender.stateMachine.changeState(CharacterState.WALK_BACKWARD, defender.context, 0);
    collisionSystem.check(attacker, defender, InputBit.RIGHT);

    expect(defender.health).toBe(CONFIG.DEFAULT_HEALTH - unblockable.damage);
    expect(defender.stateMachine.currentState).toBe(CharacterState.HIT_STUN);
  });

  it('applies guard break stun when a guard-breaking attack is blocked', () => {
    const onGuardBreak = vi.fn();
    const system = new CollisionSystem({ onGuardBreak });
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    const guardBreaker = { ...LIGHT_SLASH, guardBreak: true, blockstun: 50 };
    attacker.startAttack(guardBreaker);
    advanceToActive(attacker);

    defender.stateMachine.changeState(CharacterState.WALK_BACKWARD, defender.context, 0);
    const previousHealth = defender.health;
    system.check(attacker, defender, InputBit.RIGHT);

    expect(defender.health).toBe(previousHealth);
    expect(defender.stateMachine.currentState).toBe(CharacterState.GUARD_BREAK_STUN);
    expect(onGuardBreak).toHaveBeenCalledOnce();
  });
});
