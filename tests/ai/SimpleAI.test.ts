import { describe, it, expect } from 'vitest';

import { SimpleAI } from '../../src/ai/SimpleAI';
import { Character } from '../../src/characters/Character';
import { InputBit } from '../../src/types/InputTypes';

function makePlayer1(x = 80): Character {
  return new Character({ x, y: 0, facing: 'right' });
}

function makePlayer2(x = 240): Character {
  return new Character({ x, y: 0, facing: 'left' });
}

describe('SimpleAI', () => {
  it('walks player 2 toward player 1 using the facing-relative forward input', () => {
    const ai = new SimpleAI();
    const player1 = makePlayer1(80);
    const player2 = makePlayer2(240);

    const state = ai.update(player1, player2, 16);

    expect(state & InputBit.LEFT).toBe(InputBit.LEFT);
    expect(state & InputBit.RIGHT).toBe(0);
  });

  it('backs away from player 1 using the facing-relative backward input', () => {
    const ai = new SimpleAI(() => 0.6);
    const player1 = makePlayer1(235);
    const player2 = makePlayer2(240);

    const state = ai.update(player1, player2, 600);

    expect(state & InputBit.RIGHT).toBe(InputBit.RIGHT);
    expect(state & InputBit.LEFT).toBe(0);
  });

  it('attacks when the injected random value is below the threshold', () => {
    const ai = new SimpleAI(() => 0.4);
    const player1 = makePlayer1(235);
    const player2 = makePlayer2(240);

    const state = ai.update(player1, player2, 600);

    expect(state & InputBit.LIGHT_SLASH).toBe(InputBit.LIGHT_SLASH);
  });

  it('uses Math.random by default', () => {
    const ai = new SimpleAI();
    const player1 = makePlayer1(235);
    const player2 = makePlayer2(240);

    const state = ai.update(player1, player2, 600);

    // The result should be either an attack or a back-away input.
    const hasAction =
      (state & InputBit.LIGHT_SLASH) === InputBit.LIGHT_SLASH ||
      (state & InputBit.RIGHT) === InputBit.RIGHT;
    expect(hasAction).toBe(true);
  });
});
