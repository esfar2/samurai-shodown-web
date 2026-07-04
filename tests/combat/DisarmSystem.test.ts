import { describe, it, expect } from 'vitest';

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

function inputQcf(faceRight: boolean): InputBit[] {
  return faceRight
    ? [InputBit.DOWN, InputBit.DOWN | InputBit.RIGHT, InputBit.RIGHT]
    : [InputBit.DOWN, InputBit.DOWN | InputBit.LEFT, InputBit.LEFT];
}

describe('Disarm / Unarmed combat', () => {
  it('disarms defender when hit by a disarming attack', () => {
    const attacker = new Character({
      x: 200,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });
    const defender = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    attacker.addRage(attacker.maxRageGauge);
    const qcf = inputQcf(true);
    qcf.forEach((dir) => attacker.update(press(dir), frameTime));
    attacker.update(press(InputBit.RIGHT, InputBit.MEDIUM_SLASH, InputBit.HEAVY_SLASH), frameTime);

    for (let i = 0; i < attacker.currentAttack!.startup; i += 1) {
      attacker.update(0, frameTime);
    }

    expect(defender.isArmed).toBe(true);
    new CollisionSystem().check(attacker, defender);
    expect(defender.isArmed).toBe(false);
    expect(defender.droppedWeapon).not.toBeNull();
  });

  it('prevents special moves while unarmed', () => {
    const attacker = new Character({
      x: 200,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    attacker.disarm();
    const qcf = inputQcf(true);
    qcf.forEach((dir) => attacker.update(press(dir), frameTime));
    attacker.update(press(InputBit.RIGHT, InputBit.HEAVY_SLASH), frameTime);

    expect(attacker.currentAttack?.name).not.toBe('Crescent Moon Slash');
  });

  it('switches to unarmed moves while disarmed', () => {
    const attacker = new Character({
      x: 200,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    attacker.disarm();
    // Move the dropped weapon away so the character does not immediately pick it up.
    attacker.droppedWeapon!.position.x = 300;
    attacker.update(press(InputBit.LIGHT_SLASH), frameTime);

    expect(attacker.currentAttack?.name).toContain('Unarmed');
  });

  it('picks up weapon after walking over it', () => {
    const character = new Character({
      x: 200,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.disarm();
    const weapon = character.droppedWeapon!;

    // Move weapon directly onto the character and ground it.
    weapon.position.x = character.position.x;
    weapon.position.y = CONFIG.GROUND_Y;
    weapon.velocity.x = 0;
    weapon.velocity.y = 0;

    character.update(0, frameTime);

    expect(character.droppedWeapon).toBeNull();
    expect(character.stateMachine.currentState).toBe(CharacterState.PICKUP_WEAPON);

    for (let i = 0; i < 35; i += 1) {
      character.update(0, frameTime);
    }

    expect(character.isArmed).toBe(true);
    expect(character.stateMachine.currentState).toBe(CharacterState.IDLE);
  });

  it('respawns weapon at feet after timeout', () => {
    const character = new Character({
      x: 200,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.disarm();
    const weapon = character.droppedWeapon!;
    weapon.position.x = 300;

    for (let i = 0; i < 11 * CONFIG.FPS; i += 1) {
      weapon.update(frameTime);
    }

    expect(weapon.position.x).toBe(character.position.x);
  });
});
