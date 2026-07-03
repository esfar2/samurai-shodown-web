import { describe, it, expect, beforeEach } from 'vitest';

import { Character } from '../../src/characters/Character';
import { CollisionSystem } from '../../src/combat/CollisionSystem';
import {
  CROUCH_LIGHT_SLASH,
  HEAVY_SLASH,
  LIGHT_SLASH,
} from '../../src/combat/AttackDefinition';
import { CharacterState } from '../../src/types/CharacterTypes';
import { CONFIG } from '../../src/config';
import { InputBit } from '../../src/types/InputTypes';

describe('Blocking', () => {
  const frameTime = CONFIG.FRAME_TIME;
  let collisionSystem: CollisionSystem;

  beforeEach(() => {
    collisionSystem = new CollisionSystem();
  });

  function advanceToActive(character: Character, attack = LIGHT_SLASH): void {
    for (let i = 0; i < attack.startup; i += 1) {
      character.update(0, frameTime);
    }
  }

  it('standing block reduces damage to chip', () => {
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    // Defender holds back (RIGHT because they face left).
    defender.update(InputBit.RIGHT, frameTime);
    expect(defender.stateMachine.currentState).toBe(CharacterState.WALK_BACKWARD);

    attacker.startAttack(LIGHT_SLASH);
    advanceToActive(attacker);
    collisionSystem.check(attacker, defender, InputBit.RIGHT);

    const expectedChip = Math.max(
      1,
      Math.floor(LIGHT_SLASH.damage * CONFIG.CHIP_DAMAGE_RATIO),
    );
    expect(defender.health).toBe(CONFIG.DEFAULT_HEALTH - expectedChip);
    expect(defender.stateMachine.currentState).toBe(CharacterState.BLOCK_STUN);
  });

  it('down-back blocks low attacks', () => {
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    defender.update(InputBit.DOWN | InputBit.RIGHT, frameTime);
    expect(defender.stateMachine.currentState).toBe(CharacterState.CROUCH);

    attacker.startAttack(CROUCH_LIGHT_SLASH);
    advanceToActive(attacker, CROUCH_LIGHT_SLASH);
    collisionSystem.check(attacker, defender, InputBit.DOWN | InputBit.RIGHT);

    const expectedChip = Math.max(
      1,
      Math.floor(CROUCH_LIGHT_SLASH.damage * CONFIG.CHIP_DAMAGE_RATIO),
    );
    expect(defender.health).toBe(CONFIG.DEFAULT_HEALTH - expectedChip);
    expect(defender.stateMachine.currentState).toBe(CharacterState.BLOCK_STUN);
  });

  it('standing block does not block a low attack', () => {
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    defender.update(InputBit.RIGHT, frameTime);
    expect(defender.stateMachine.currentState).toBe(CharacterState.WALK_BACKWARD);

    attacker.startAttack(CROUCH_LIGHT_SLASH);
    advanceToActive(attacker, CROUCH_LIGHT_SLASH);
    collisionSystem.check(attacker, defender, InputBit.RIGHT);

    expect(defender.health).toBe(CONFIG.DEFAULT_HEALTH - CROUCH_LIGHT_SLASH.damage);
    expect(defender.stateMachine.currentState).toBe(CharacterState.HIT_STUN);
  });

  it('Heavy Slash causes knockdown', () => {
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    attacker.startAttack(HEAVY_SLASH);
    advanceToActive(attacker, HEAVY_SLASH);
    collisionSystem.check(attacker, defender, 0);

    expect(defender.health).toBe(CONFIG.DEFAULT_HEALTH - HEAVY_SLASH.damage);
    expect(defender.stateMachine.currentState).toBe(CharacterState.KNOCKDOWN);
  });

  it('hit applies pushback to both characters', () => {
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    const attackerStartX = attacker.position.x;
    const defenderStartX = defender.position.x;

    attacker.startAttack(LIGHT_SLASH);
    advanceToActive(attacker);
    collisionSystem.check(attacker, defender, 0);

    expect(attacker.position.x).toBe(attackerStartX - CONFIG.HIT_PUSHBACK);
    expect(defender.position.x).toBe(defenderStartX + CONFIG.HIT_PUSHBACK);
  });

  it('block applies pushback to the defender only', () => {
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    defender.update(InputBit.RIGHT, frameTime);

    const attackerStartX = attacker.position.x;
    const defenderStartX = defender.position.x;

    attacker.startAttack(LIGHT_SLASH);
    advanceToActive(attacker);
    collisionSystem.check(attacker, defender, InputBit.RIGHT);

    expect(attacker.position.x).toBe(attackerStartX);
    expect(defender.position.x).toBe(defenderStartX + CONFIG.BLOCK_PUSHBACK);
  });

  it('blockstun duration falls back to hitstun when blockstun is not defined', () => {
    const attacker = new Character({ x: 200, y: CONFIG.GROUND_Y, facing: 'right' });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    defender.update(InputBit.RIGHT, frameTime);
    attacker.startAttack(LIGHT_SLASH);
    advanceToActive(attacker);
    collisionSystem.check(attacker, defender, InputBit.RIGHT);

    expect(defender.blockstunTimer).toBe(LIGHT_SLASH.hitstun);
  });
});
