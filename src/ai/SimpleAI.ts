import { Character } from '../characters/Character';
import { InputBit, InputState } from '../types/InputTypes';

export class SimpleAI {
  private thinkTimer = 0;

  update(player1: Character, player2: Character, dt: number): InputState {
    this.thinkTimer += dt;

    let state = 0;
    const distance = Math.abs(player1.position.x - player2.position.x);

    if (distance > 48) {
      // Walk toward the opponent. Player 2 faces left, so RIGHT is forward.
      state |= InputBit.RIGHT;
    } else if (this.thinkTimer > 500) {
      this.thinkTimer = 0;
      if (Math.random() < 0.5) {
        state |= InputBit.LIGHT_SLASH;
      } else {
        // Back away.
        state |= InputBit.LEFT;
      }
    }

    return state;
  }
}
