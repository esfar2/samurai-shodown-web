import { describe, it, expect } from 'vitest';

import {
  CROUCH_HEAVY_SLASH,
  CROUCH_KICK,
  CROUCH_LIGHT_SLASH,
  CROUCH_MEDIUM_SLASH,
  HEAVY_SLASH,
  JUMP_HEAVY_SLASH,
  JUMP_KICK,
  JUMP_LIGHT_SLASH,
  JUMP_MEDIUM_SLASH,
  KICK,
  LIGHT_SLASH,
  MEDIUM_SLASH,
  PHASE_1_ATTACKS,
  PHASE_1_CROUCH_ATTACKS,
  PHASE_1_JUMP_ATTACKS,
  getAttackFromInput,
} from '../../src/combat/AttackDefinition';
import { InputBit } from '../../src/types/InputTypes';
import { CharacterState } from '../../src/types/CharacterTypes';

describe('AttackDefinition', () => {
  it('exports four phase-1 attacks', () => {
    expect(PHASE_1_ATTACKS).toHaveLength(4);
  });

  it('exports four crouch attacks', () => {
    expect(PHASE_1_CROUCH_ATTACKS).toHaveLength(4);
  });

  it('exports four jump attacks', () => {
    expect(PHASE_1_JUMP_ATTACKS).toHaveLength(4);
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

  it('Crouch Light Slash has expected frame data', () => {
    expect(CROUCH_LIGHT_SLASH).toMatchObject({
      name: 'Crouch Light Slash',
      startup: 3,
      active: 2,
      recovery: 6,
      damage: 5,
      hitstun: 10,
      hitbox: { x: 14, y: -20, width: 22, height: 12 },
    });
  });

  it('Crouch Medium Slash has expected frame data', () => {
    expect(CROUCH_MEDIUM_SLASH).toMatchObject({
      name: 'Crouch Medium Slash',
      startup: 6,
      active: 3,
      recovery: 10,
      damage: 10,
      hitstun: 14,
      hitbox: { x: 16, y: -24, width: 30, height: 14 },
    });
  });

  it('Crouch Heavy Slash has expected frame data', () => {
    expect(CROUCH_HEAVY_SLASH).toMatchObject({
      name: 'Crouch Heavy Slash',
      startup: 12,
      active: 4,
      recovery: 18,
      damage: 18,
      hitstun: 20,
      hitbox: { x: 18, y: -28, width: 38, height: 16 },
    });
  });

  it('Crouch Kick has expected frame data', () => {
    expect(CROUCH_KICK).toMatchObject({
      name: 'Crouch Kick',
      startup: 4,
      active: 2,
      recovery: 8,
      damage: 4,
      hitstun: 8,
      hitbox: { x: 12, y: -16, width: 20, height: 10 },
    });
  });

  it('Jump Light Slash has expected frame data', () => {
    expect(JUMP_LIGHT_SLASH).toMatchObject({
      name: 'Jump Light Slash',
      startup: 4,
      recovery: 0,
      damage: 8,
      hitstun: 12,
      hitbox: { x: 14, y: -52, width: 22, height: 14 },
    });
    expect(JUMP_LIGHT_SLASH.activeUntilLanding).toBe(true);
  });

  it('Jump Medium Slash has expected frame data', () => {
    expect(JUMP_MEDIUM_SLASH).toMatchObject({
      name: 'Jump Medium Slash',
      startup: 6,
      recovery: 0,
      damage: 14,
      hitstun: 16,
      hitbox: { x: 16, y: -56, width: 30, height: 18 },
    });
    expect(JUMP_MEDIUM_SLASH.activeUntilLanding).toBe(true);
  });

  it('Jump Heavy Slash has expected frame data', () => {
    expect(JUMP_HEAVY_SLASH).toMatchObject({
      name: 'Jump Heavy Slash',
      startup: 10,
      recovery: 0,
      damage: 20,
      hitstun: 20,
      hitbox: { x: 18, y: -60, width: 36, height: 22 },
    });
    expect(JUMP_HEAVY_SLASH.activeUntilLanding).toBe(true);
  });

  it('Jump Kick has expected frame data', () => {
    expect(JUMP_KICK).toMatchObject({
      name: 'Jump Kick',
      startup: 4,
      recovery: 0,
      damage: 6,
      hitstun: 10,
      hitbox: { x: 12, y: -30, width: 20, height: 12 },
    });
    expect(JUMP_KICK.activeUntilLanding).toBe(true);
  });

  it('maps LIGHT_SLASH input to Light Slash while standing', () => {
    expect(getAttackFromInput(InputBit.LIGHT_SLASH, CharacterState.IDLE)).toBe(LIGHT_SLASH);
    expect(getAttackFromInput(InputBit.LIGHT_SLASH, CharacterState.WALK_FORWARD)).toBe(
      LIGHT_SLASH,
    );
    expect(getAttackFromInput(InputBit.LIGHT_SLASH, CharacterState.WALK_BACKWARD)).toBe(
      LIGHT_SLASH,
    );
  });

  it('maps MEDIUM_SLASH input to Medium Slash while standing', () => {
    expect(getAttackFromInput(InputBit.MEDIUM_SLASH, CharacterState.IDLE)).toBe(MEDIUM_SLASH);
  });

  it('maps HEAVY_SLASH input to Heavy Slash while standing', () => {
    expect(getAttackFromInput(InputBit.HEAVY_SLASH, CharacterState.IDLE)).toBe(HEAVY_SLASH);
  });

  it('maps KICK input to Kick while standing', () => {
    expect(getAttackFromInput(InputBit.KICK, CharacterState.IDLE)).toBe(KICK);
  });

  it('maps attack inputs to crouch variants while crouching', () => {
    expect(getAttackFromInput(InputBit.LIGHT_SLASH, CharacterState.CROUCH)).toBe(
      CROUCH_LIGHT_SLASH,
    );
    expect(getAttackFromInput(InputBit.MEDIUM_SLASH, CharacterState.CROUCH)).toBe(
      CROUCH_MEDIUM_SLASH,
    );
    expect(getAttackFromInput(InputBit.HEAVY_SLASH, CharacterState.CROUCH)).toBe(
      CROUCH_HEAVY_SLASH,
    );
    expect(getAttackFromInput(InputBit.KICK, CharacterState.CROUCH)).toBe(CROUCH_KICK);
  });

  it('maps attack inputs to jump variants while jumping', () => {
    expect(getAttackFromInput(InputBit.LIGHT_SLASH, CharacterState.JUMP_RISE)).toBe(
      JUMP_LIGHT_SLASH,
    );
    expect(getAttackFromInput(InputBit.MEDIUM_SLASH, CharacterState.JUMP_APEX)).toBe(
      JUMP_MEDIUM_SLASH,
    );
    expect(getAttackFromInput(InputBit.HEAVY_SLASH, CharacterState.JUMP_FALL)).toBe(
      JUMP_HEAVY_SLASH,
    );
    expect(getAttackFromInput(InputBit.KICK, CharacterState.JUMP_RISE)).toBe(JUMP_KICK);
  });

  it('returns null for neutral input', () => {
    expect(getAttackFromInput(0, CharacterState.IDLE)).toBeNull();
  });
});
