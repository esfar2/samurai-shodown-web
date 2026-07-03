import { describe, it, expect } from 'vitest';
import { Game } from '../src/Game';

describe('Game', () => {
  it('should be defined and expose a start method', () => {
    const container = document.createElement('div');
    const game = new Game(container);

    expect(game).toBeDefined();
    expect(typeof game.start).toBe('function');
  });
});
