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

  it('should be defined and expose async start and stop methods', () => {
    const container = document.createElement('div');
    const game = new Game(container);

    expect(game).toBeDefined();
    expect(typeof game.start).toBe('function');
    expect(typeof game.stop).toBe('function');
    expect(game.start()).toBeInstanceOf(Promise);
  });

  it('should initialize PixiJS with 320x224 internal resolution and pixelated rendering', async () => {
    const container = document.createElement('div');
    const game = new Game(container);

    await game.start();

    expect(mockInit).toHaveBeenCalledWith(
      expect.objectContaining({
        width: 320,
        height: 224,
        backgroundColor: 0x000000,
      }),
    );
    expect(container.querySelector('canvas')).toBeTruthy();
    expect(container.querySelector('canvas')?.style.imageRendering).toBe('pixelated');

    game.stop();
  });

  it('should stop cleanly without throwing', async () => {
    const container = document.createElement('div');
    const game = new Game(container);

    await game.start();
    expect(() => game.stop()).not.toThrow();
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
