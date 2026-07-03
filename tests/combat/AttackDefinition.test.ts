import { describe, it, expect } from 'vitest';

import {
  HEAVY_SLASH,
  KICK,
  LIGHT_SLASH,
  MEDIUM_SLASH,
  PHASE_1_ATTACKS,
  getAttackFromInput,
} from '../../src/combat/AttackDefinition';
import { InputBit } from '../../src/types/InputTypes';

describe('AttackDefinition', () => {
  it('exports four phase-1 attacks', () => {
    expect(PHASE_1_ATTACKS).toHaveLength(4);
  });

  it('Light Slash has expected frame data', () => {
    expect(LIGHT_SLASH).toMatchObject({
      name: 'Light Slash',
      startup: 4,
      active: 2,
      recovery: 8,
      damage: 8,
      hitstun: 12,
      hitbox: { x: 16, y: -48, width: 24, height: 16 },
    });
  });

  it('Medium Slash has expected frame data', () => {
    expect(MEDIUM_SLASH).toMatchObject({
      name: 'Medium Slash',
      startup: 8,
      active: 3,
      recovery: 14,
      damage: 14,
      hitstun: 16,
      hitbox: { x: 16, y: -56, width: 32, height: 20 },
    });
  });

  it('Heavy Slash has expected frame data', () => {
    expect(HEAVY_SLASH).toMatchObject({
      name: 'Heavy Slash',
      startup: 16,
      active: 4,
      recovery: 24,
      damage: 24,
      hitstun: 24,
      hitbox: { x: 16, y: -60, width: 40, height: 24 },
    });
  });

  it('Kick has expected frame data', () => {
    expect(KICK).toMatchObject({
      name: 'Kick',
      startup: 5,
      active: 2,
      recovery: 10,
      damage: 6,
      hitstun: 10,
      hitbox: { x: 12, y: -24, width: 20, height: 12 },
    });
  });

  it('maps LIGHT_SLASH input to Light Slash', () => {
    expect(getAttackFromInput(InputBit.LIGHT_SLASH)).toBe(LIGHT_SLASH);
  });

  it('maps MEDIUM_SLASH input to Medium Slash', () => {
    expect(getAttackFromInput(InputBit.MEDIUM_SLASH)).toBe(MEDIUM_SLASH);
  });

  it('maps HEAVY_SLASH input to Heavy Slash', () => {
    expect(getAttackFromInput(InputBit.HEAVY_SLASH)).toBe(HEAVY_SLASH);
  });

  it('maps KICK input to Kick', () => {
    expect(getAttackFromInput(InputBit.KICK)).toBe(KICK);
  });

  it('returns null for neutral input', () => {
    expect(getAttackFromInput(0)).toBeNull();
  });
});
