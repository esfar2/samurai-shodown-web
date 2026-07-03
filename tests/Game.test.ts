import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('../src/Renderer', async () => {
  const { createMockRenderer } = await import('./mocks/RendererMock');
  return {
    Renderer: vi.fn((container: HTMLElement) => createMockRenderer(container)),
  };
});

import { Game } from '../src/Game';
import { Renderer } from '../src/Renderer';
import { CONFIG } from '../src/config';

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

  it('should expose a destroy method that cleans up loop, input, renderer, and stage', async () => {
    const container = document.createElement('div');
    const game = new Game(container);

    await game.start();

    const loopStopSpy = vi.spyOn(
      (game as unknown as { loop: { stop: () => void } }).loop,
      'stop',
    );
    const inputDestroySpy = vi.spyOn(
      (game as unknown as { input: { destroy: () => void } }).input,
      'destroy',
    );
    const rendererClearSpy = vi.spyOn(
      (game as unknown as { renderer: { clear: () => void } }).renderer,
      'clear',
    );
    const rendererDestroySpy = vi.spyOn(
      (game as unknown as { renderer: { destroy: () => void } }).renderer,
      'destroy',
    );

    expect(() => game.destroy()).not.toThrow();

    expect(loopStopSpy).toHaveBeenCalled();
    expect(inputDestroySpy).toHaveBeenCalled();
    expect(rendererClearSpy).toHaveBeenCalled();
    expect(rendererDestroySpy).toHaveBeenCalled();
  });

  it('should handle renderer init failure gracefully', async () => {
    vi.mocked(Renderer).mockImplementationOnce(
      () =>
        ({
          init: vi.fn().mockRejectedValueOnce(new Error('WebGL unavailable')),
          app: { canvas: document.createElement('canvas') },
          stage: { removeChildren: vi.fn(), addChild: vi.fn() },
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

  it('should run a frame update including collision system without errors', () => {
    const container = document.createElement('div');
    const game = new Game(container);

    expect(() => {
      (game as unknown as { update: (dt: number) => void }).update(CONFIG.FRAME_TIME);
    }).not.toThrow();
  });

  it('freezes character updates and collisions while the round is not fighting', () => {
    const container = document.createElement('div');
    const game = new Game(container);
    const exposed = game as unknown as {
      update: (dt: number) => void;
      player1: { update: () => void };
      player2: { update: () => void };
      collisionSystem: { checkBoth: () => void };
      roundSystem: { state: string };
    };

    const player1UpdateSpy = vi.spyOn(exposed.player1, 'update');
    const player2UpdateSpy = vi.spyOn(exposed.player2, 'update');
    const checkBothSpy = vi.spyOn(exposed.collisionSystem, 'checkBoth');

    exposed.roundSystem.state = 'ko';
    exposed.update(CONFIG.FRAME_TIME);

    expect(player1UpdateSpy).not.toHaveBeenCalled();
    expect(player2UpdateSpy).not.toHaveBeenCalled();
    expect(checkBothSpy).not.toHaveBeenCalled();
  });
});
