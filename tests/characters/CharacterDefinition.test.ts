import { describe, it, expect } from 'vitest';

import { HAOHMARU } from '../../src/characters/definitions/Haohmaru';
import { NAKORURU } from '../../src/characters/definitions/Nakoruru';

describe('CharacterDefinition', () => {
  it('Haohmaru exports expected stats', () => {
    expect(HAOHMARU).toMatchObject({
      id: 'haohmaru',
      name: 'Haohmaru',
      archetype: 'All-Rounder',
      health: 100,
      walkSpeed: 2,
      jumpVelocity: -8,
      hurtbox: { width: 32, height: 64 },
      color: 0xff0000,
    });
  });

  it('Nakoruru exports expected stats', () => {
    expect(NAKORURU).toMatchObject({
      id: 'nakoruru',
      name: 'Nakoruru',
      archetype: 'Rushdown',
      health: 90,
      walkSpeed: 2.5,
      jumpVelocity: -9,
      hurtbox: { width: 28, height: 56 },
      color: 0xff69b4,
    });
  });

  it('Haohmaru has all expected moves', () => {
    expect(Object.keys(HAOHMARU.moves)).toHaveLength(12);
    expect(HAOHMARU.moves.lightSlash).toBeDefined();
    expect(HAOHMARU.moves.mediumSlash).toBeDefined();
    expect(HAOHMARU.moves.heavySlash).toBeDefined();
    expect(HAOHMARU.moves.kick).toBeDefined();
    expect(HAOHMARU.moves.crouchLightSlash).toBeDefined();
    expect(HAOHMARU.moves.crouchMediumSlash).toBeDefined();
    expect(HAOHMARU.moves.crouchHeavySlash).toBeDefined();
    expect(HAOHMARU.moves.crouchKick).toBeDefined();
    expect(HAOHMARU.moves.jumpLightSlash).toBeDefined();
    expect(HAOHMARU.moves.jumpMediumSlash).toBeDefined();
    expect(HAOHMARU.moves.jumpHeavySlash).toBeDefined();
    expect(HAOHMARU.moves.jumpKick).toBeDefined();
  });

  it('Nakoruru has all expected moves', () => {
    expect(Object.keys(NAKORURU.moves)).toHaveLength(12);
    expect(NAKORURU.moves.lightSlash).toBeDefined();
    expect(NAKORURU.moves.heavySlash).toBeDefined();
    expect(NAKORURU.moves.jumpKick).toBeDefined();
  });

  it('Haohmaru heavy slash has longer range and higher damage', () => {
    expect(HAOHMARU.moves.heavySlash.damage).toBe(24);
    expect(HAOHMARU.moves.heavySlash.hitbox.width).toBe(44);
    expect(HAOHMARU.moves.heavySlash.startup).toBe(16);
  });

  it('Nakoruru heavy slash has shorter range, faster startup, and lower damage', () => {
    expect(NAKORURU.moves.heavySlash.damage).toBe(18);
    expect(NAKORURU.moves.heavySlash.hitbox.width).toBe(30);
    expect(NAKORURU.moves.heavySlash.startup).toBe(12);
  });
});
