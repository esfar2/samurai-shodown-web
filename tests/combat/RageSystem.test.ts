import { describe, it, expect, beforeEach } from 'vitest';

import { Character } from '../../src/characters/Character';
import { HAOHMARU } from '../../src/characters/definitions/Haohmaru';
import { CollisionSystem } from '../../src/combat/CollisionSystem';
import { CharacterState } from '../../src/types/CharacterTypes';
import { InputBit } from '../../src/types/InputTypes';
import { CONFIG } from '../../src/config';

const frameTime = CONFIG.FRAME_TIME;

function press(...bits: InputBit[]): number {
  return bits.reduce((state, bit) => state | bit, 0);
}

function advanceToActive(character: Character): void {
  if (character.currentAttack === null) return;
  for (let i = 0; i < character.currentAttack.startup; i += 1) {
    character.update(0, frameTime);
  }
}

function inputQcf(faceRight: boolean): InputBit[] {
  return faceRight
    ? [InputBit.DOWN, InputBit.DOWN | InputBit.RIGHT, InputBit.RIGHT]
    : [InputBit.DOWN, InputBit.DOWN | InputBit.LEFT, InputBit.LEFT];
}

describe('Rage System', () => {
  it('builds rage when taking damage', () => {
    const character = new Character({ x: 0, y: CONFIG.GROUND_Y, facing: 'right' });
    character.takeDamage(20);
    expect(character.rageGauge).toBe(10);
  });

  it('caps rage at max and enters rage mode', () => {
    const character = new Character({ x: 0, y: CONFIG.GROUND_Y, facing: 'right' });
    character.addRage(120);
    expect(character.rageGauge).toBe(character.maxRageGauge);
    expect(character.inRageMode).toBe(true);
  });

  it('does not build rage during rage explosion', () => {
    const character = new Character({ x: 0, y: CONFIG.GROUND_Y, facing: 'right' });
    character.inRageExplosion = true;
    character.explosionGauge = 50;
    character.takeDamage(20);
    expect(character.rageGauge).toBe(0);
  });
});

describe('Weapon Flipping Technique', () => {
  it('requires rage mode to execute', () => {
    const attacker = new Character({
      x: 200,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    // Fill rage and perform QCF + Medium+Heavy Slash.
    attacker.addRage(attacker.maxRageGauge);
    const qcf = inputQcf(true);
    qcf.forEach((dir) => attacker.update(press(dir), frameTime));
    attacker.update(press(InputBit.RIGHT, InputBit.MEDIUM_SLASH, InputBit.HEAVY_SLASH), frameTime);

    expect(attacker.currentAttack?.name).toBe('Weapon Flipping Technique');
    expect(attacker.inRageMode).toBe(false);
    expect(attacker.rageGauge).toBe(0);

    advanceToActive(attacker);
    new CollisionSystem().check(attacker, defender);
    expect(defender.isArmed).toBe(false);
  });

  it('does not execute WFT without rage', () => {
    const attacker = new Character({
      x: 200,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    const qcf = inputQcf(true);
    qcf.forEach((dir) => attacker.update(press(dir), frameTime));
    attacker.update(press(InputBit.RIGHT, InputBit.MEDIUM_SLASH, InputBit.HEAVY_SLASH), frameTime);

    expect(attacker.currentAttack?.name).not.toBe('Weapon Flipping Technique');
  });
});

describe('Rage Explosion', () => {
  let attacker: Character;

  beforeEach(() => {
    attacker = new Character({
      x: 160,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });
  });

  it('activates with ABC when rage is full and once per match', () => {
    attacker.addRage(attacker.maxRageGauge);
    attacker.update(
      press(InputBit.LIGHT_SLASH, InputBit.MEDIUM_SLASH, InputBit.HEAVY_SLASH),
      frameTime,
    );

    expect(attacker.stateMachine.currentState).toBe(CharacterState.RAGE_EXPLOSION);
    expect(attacker.rageExplosionUsed).toBe(true);
    expect(attacker.rageGauge).toBe(0);
    expect(attacker.inRageExplosion).toBe(true);
    expect(attacker.explosionGauge).toBe(attacker.maxRageGauge);

    // Refill rage and try again.
    attacker.addRage(attacker.maxRageGauge);
    attacker.update(
      press(InputBit.LIGHT_SLASH, InputBit.MEDIUM_SLASH, InputBit.HEAVY_SLASH),
      frameTime,
    );
    expect(attacker.stateMachine.currentState).toBe(CharacterState.RAGE_EXPLOSION);
  });

  it('drains explosion gauge over time and exits explosion', () => {
    attacker.addRage(attacker.maxRageGauge);
    attacker.startRageExplosion();
    expect(attacker.inRageExplosion).toBe(true);

    for (let i = 0; i < 8 * CONFIG.FPS + 2; i += 1) {
      attacker.update(0, frameTime);
    }

    expect(attacker.inRageExplosion).toBe(false);
    expect(attacker.explosionGauge).toBe(0);
    expect(attacker.stateMachine.currentState).toBe(CharacterState.IDLE);
  });
});

describe('Lightning Blade (Issen)', () => {
  it('requires rage explosion and scales damage with remaining gauge', () => {
    const attacker = new Character({
      x: 200,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    attacker.addRage(attacker.maxRageGauge);
    attacker.startRageExplosion();
    expect(attacker.inRageExplosion).toBe(true);

    attacker.update(
      press(InputBit.LIGHT_SLASH, InputBit.MEDIUM_SLASH),
      frameTime,
    );
    expect(attacker.currentAttack?.name).toBe('Lightning Blade');

    advanceToActive(attacker);
    const previousHealth = defender.health;
    new CollisionSystem().check(attacker, defender);

    expect(defender.health).toBeLessThan(previousHealth);
    expect(defender.stateMachine.currentState).toBe(CharacterState.KNOCKDOWN);
    expect(attacker.inRageExplosion).toBe(false);
    expect(attacker.explosionGauge).toBe(0);
  });
});

describe('Round reset', () => {
  it('preserves rageExplosionUsed but resets rage and disarm', () => {
    const character = new Character({
      x: 0,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });
    character.addRage(character.maxRageGauge);
    character.startRageExplosion();
    character.disarm();
    expect(character.rageExplosionUsed).toBe(true);
    expect(character.isArmed).toBe(false);

    character.resetForRound(80);
    expect(character.rageExplosionUsed).toBe(true);
    expect(character.rageGauge).toBe(0);
    expect(character.inRageMode).toBe(false);
    expect(character.inRageExplosion).toBe(false);
    expect(character.explosionGauge).toBe(0);
    expect(character.isArmed).toBe(true);
  });
});
