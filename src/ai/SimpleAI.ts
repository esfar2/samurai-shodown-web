import { Character } from '../characters/Character';
import { InputBit, InputState } from '../types/InputTypes';

export class SimpleAI {
  private thinkTimer = 0;
  private readonly random: () => number;

  constructor(random: () => number = Math.random) {
    this.random = random;
  }

  update(player1: Character, player2: Character, dt: number): InputState {
    this.thinkTimer += dt;

    let state = 0;
    const distance = Math.abs(player1.position.x - player2.position.x);

    // Player 2 faces left, so its forward input is LEFT and backward is RIGHT.
    if (distance > 48) {
      // Walk toward the opponent.
      state |= InputBit.LEFT;
    } else if (this.thinkTimer > 500) {
      this.thinkTimer = 0;
      if (this.random() < 0.5) {
        state |= InputBit.LIGHT_SLASH;
      } else {
        // Back away.
        state |= InputBit.RIGHT;
      }
    }

    return state;
  }
}
