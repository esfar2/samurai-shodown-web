import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('../src/Renderer', () => ({
  Renderer: vi.fn((container: HTMLElement) => {
    const canvas = document.createElement('canvas');
    return {
      init: vi.fn().mockImplementation(() => {
        container.appendChild(canvas);
        return Promise.resolve();
      }),
      app: { canvas },
      stage: { removeChildren: vi.fn() },
      container,
    };
  }),
}));

import { Game } from '../src/Game';
import { Renderer } from '../src/Renderer';

describe('Game', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should be defined and expose async start and stop methods', () => {
    const container = document.createElement('div');
    const game = new Game(container);

    expect(game).toBeDefined();
    expect(typeof game.start).toBe('function');
    expect(typeof game.stop).toBe('function');
    expect(game.start()).toBeInstanceOf(Promise);
  });

  it('should initialize the renderer and start the game loop', async () => {
    const container = document.createElement('div');
    const game = new Game(container);

    await game.start();

    expect(Renderer).toHaveBeenCalledWith(container);
    expect(container.querySelector('canvas')).toBeTruthy();

    game.stop();
  });

  it('should stop cleanly without throwing', async () => {
    const container = document.createElement('div');
    const game = new Game(container);

    await game.start();
    expect(() => game.stop()).not.toThrow();
  });

  it('should handle renderer init failure gracefully', async () => {
    vi.mocked(Renderer).mockImplementationOnce(
      () =>
        ({
          init: vi.fn().mockRejectedValueOnce(new Error('WebGL unavailable')),
          app: { canvas: document.createElement('canvas') },
          stage: { removeChildren: vi.fn() },
          container: document.createElement('div'),
        }) as unknown as Renderer,
    );

    const container = document.createElement('div');
    const game = new Game(container);
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    await expect(game.start()).resolves.toBeUndefined();
    expect(container.querySelector('canvas')).toBeFalsy();
    expect(consoleSpy).toHaveBeenCalledWith(
      'Failed to initialize PixiJS application:',
      expect.any(Error),
    );

    consoleSpy.mockRestore();
  });
});
