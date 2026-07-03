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
import { MenuScene } from '../src/scenes/MenuScene';
import { SceneManager } from '../src/scenes/SceneManager';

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

  it('should expose a destroy method that cleans up loop, scene manager, input, renderer, and stage', async () => {
    const container = document.createElement('div');
    const game = new Game(container);

    await game.start();

    const exposed = game as unknown as {
      loop: { stop: () => void };
      sceneManager: SceneManager;
      input: { destroy: () => void };
      renderer: { clear: () => void; destroy: () => void };
    };

    const loopStopSpy = vi.spyOn(exposed.loop, 'stop');
    const sceneManagerDestroySpy = vi.spyOn(exposed.sceneManager, 'destroy');
    const inputDestroySpy = vi.spyOn(exposed.input, 'destroy');
    const rendererClearSpy = vi.spyOn(exposed.renderer, 'clear');
    const rendererDestroySpy = vi.spyOn(exposed.renderer, 'destroy');

    expect(() => game.destroy()).not.toThrow();

    expect(loopStopSpy).toHaveBeenCalled();
    expect(sceneManagerDestroySpy).toHaveBeenCalled();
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

  it('should bootstrap with a SceneManager that starts at the menu scene', async () => {
    const container = document.createElement('div');
    const game = new Game(container);

    await game.start();

    const { sceneManager } = game as unknown as {
      sceneManager: SceneManager;
    };

    expect(sceneManager.currentScene).toBeInstanceOf(MenuScene);

    game.stop();
  });

  it('should delegate update to the scene manager', async () => {
    const container = document.createElement('div');
    const game = new Game(container);

    await game.start();

    const { sceneManager } = game as unknown as {
      sceneManager: SceneManager;
    };
    const updateSpy = vi.spyOn(sceneManager, 'update');

    (game as unknown as { update: (dt: number) => void }).update(
      CONFIG.FRAME_TIME,
    );

    expect(updateSpy).toHaveBeenCalledWith(CONFIG.FRAME_TIME);

    game.stop();
  });

  it('should delegate render to the scene manager', async () => {
    const container = document.createElement('div');
    const game = new Game(container);

    await game.start();

    const { sceneManager } = game as unknown as {
      sceneManager: SceneManager;
    };
    const renderSpy = vi.spyOn(sceneManager, 'render');

    (game as unknown as { render: (interpolation: number) => void }).render(0);

    expect(renderSpy).toHaveBeenCalled();

    game.stop();
  });
});
