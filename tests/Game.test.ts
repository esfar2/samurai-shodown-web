import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockInit = vi.fn();

vi.mock('pixi.js', () => ({
  Application: vi.fn(() => ({
    init: mockInit,
    canvas: document.createElement('canvas'),
  })),
}));

import { Game } from '../src/Game';

describe('Game', () => {
  beforeEach(() => {
    mockInit.mockReset().mockResolvedValue(undefined);
  });

  it('should be defined and expose an async start method', () => {
    const container = document.createElement('div');
    const game = new Game(container);

    expect(game).toBeDefined();
    expect(typeof game.start).toBe('function');
    expect(game.start()).toBeInstanceOf(Promise);
  });

  it('should initialize PixiJS and append the canvas on start', async () => {
    const container = document.createElement('div');
    const game = new Game(container);

    await game.start();

    expect(mockInit).toHaveBeenCalledWith(
      expect.objectContaining({
        resizeTo: container,
        backgroundColor: 0x000000,
      }),
    );
    expect(container.querySelector('canvas')).toBeTruthy();
  });

  it('should handle PixiJS init failure gracefully', async () => {
    mockInit.mockRejectedValueOnce(new Error('WebGL unavailable'));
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
