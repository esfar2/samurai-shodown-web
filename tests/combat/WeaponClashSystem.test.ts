import { describe, it, expect } from 'vitest';

import { Character } from '../../src/characters/Character';
import { HAOHMARU } from '../../src/characters/definitions/Haohmaru';
import { WeaponClashSystem } from '../../src/combat/WeaponClashSystem';
import { CharacterState } from '../../src/types/CharacterTypes';
import { InputBit } from '../../src/types/InputTypes';
import { CONFIG } from '../../src/config';

const frameTime = CONFIG.FRAME_TIME;

function press(...bits: InputBit[]): number {
  return bits.reduce((state, bit) => state | bit, 0);
}

function createOpponents() {
  const p1 = new Character({
    x: 200,
    y: CONFIG.GROUND_Y,
    facing: 'right',
    definition: HAOHMARU,
  });
  const p2 = new Character({
    x: 230,
    y: CONFIG.GROUND_Y,
    facing: 'left',
    definition: HAOHMARU,
  });
  return { p1, p2 };
}

function overlapBoxes(p1: Character, p2: Character): void {
  const y = CONFIG.GROUND_Y - 40;
  p1.activeHitboxes = [{ x: p1.position.x + 10, y, width: 30, height: 40, damage: 5, hitstun: 10 }];
  p2.activeHitboxes = [{ x: p2.position.x - 40, y, width: 30, height: 40, damage: 5, hitstun: 10 }];
}

describe('Weapon Clash (Tsubazeriai)', () => {
  it('starts a clash when active hitboxes overlap', () => {
    const { p1, p2 } = createOpponents();
    overlapBoxes(p1, p2);

    const system = new WeaponClashSystem();
    system.check(p1, p2);

    expect(system.active).toBe(true);
    expect(system.timer).toBe(180);
    expect(p1.stateMachine.currentState).toBe(CharacterState.WEAPON_CLASH);
    expect(p2.stateMachine.currentState).toBe(CharacterState.WEAPON_CLASH);
  });

  it('does not start a clash when hitboxes do not overlap', () => {
    const { p1, p2 } = createOpponents();
    p1.activeHitboxes = [{ x: 0, y: 0, width: 10, height: 10, damage: 5, hitstun: 10 }];
    p2.activeHitboxes = [{ x: 100, y: 100, width: 10, height: 10, damage: 5, hitstun: 10 }];

    const system = new WeaponClashSystem();
    system.check(p1, p2);

    expect(system.active).toBe(false);
    expect(p1.stateMachine.currentState).not.toBe(CharacterState.WEAPON_CLASH);
  });

  it('counts button mashing during the clash', () => {
    const { p1, p2 } = createOpponents();
    overlapBoxes(p1, p2);

    const system = new WeaponClashSystem();
    system.check(p1, p2);

    system.update(press(InputBit.LIGHT_SLASH), 0, frameTime);
    system.update(press(InputBit.MEDIUM_SLASH), 0, frameTime);
    system.update(press(InputBit.HEAVY_SLASH), 0, frameTime);

    expect(system.p1Score).toBe(3);
    expect(system.p2Score).toBe(0);
  });

  it('disarms the loser when the clash ends', () => {
    const { p1, p2 } = createOpponents();
    overlapBoxes(p1, p2);

    const system = new WeaponClashSystem();
    system.check(p1, p2);

    system.update(press(InputBit.LIGHT_SLASH), 0, frameTime);
    system.update(0, 0, 180 * frameTime);

    expect(system.active).toBe(false);
    expect(p1.isArmed).toBe(true);
    expect(p2.isArmed).toBe(false);
    expect(p1.stateMachine.currentState).toBe(CharacterState.IDLE);
    expect(p2.stateMachine.currentState).toBe(CharacterState.IDLE);
  });

  it('disarms both fighters when the clash is a tie', () => {
    const { p1, p2 } = createOpponents();
    overlapBoxes(p1, p2);

    const system = new WeaponClashSystem();
    system.check(p1, p2);

    system.update(0, 0, 180 * frameTime);

    expect(system.active).toBe(false);
    expect(p1.isArmed).toBe(false);
    expect(p2.isArmed).toBe(false);
  });

  it('enforces a cooldown before another clash can begin', () => {
    const { p1, p2 } = createOpponents();
    overlapBoxes(p1, p2);

    const system = new WeaponClashSystem();
    system.check(p1, p2);
    system.update(0, 0, 180 * frameTime);

    system.check(p1, p2);
    expect(system.active).toBe(false);
    expect(system.cooldown).toBeGreaterThan(0);
  });
});
