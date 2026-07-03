import { describe, it, expect, vi } from 'vitest';

import { SceneManager } from '../../src/scenes/SceneManager';
import type { Scene } from '../../src/scenes/Scene';

function makeScene(): Scene {
  return {
    update: vi.fn(),
    render: vi.fn(),
    destroy: vi.fn(),
  };
}

describe('SceneManager', () => {
  it('starts with no current scene', () => {
    const manager = new SceneManager();

    expect(manager.currentScene).toBeNull();
  });

  it('changeScene destroys the old scene and sets the new one', () => {
    const manager = new SceneManager();
    const oldScene = makeScene();

    manager.changeScene(oldScene);
    expect(manager.currentScene).toBe(oldScene);

    const newScene = makeScene();
    manager.changeScene(newScene);

    expect(oldScene.destroy).toHaveBeenCalled();
    expect(manager.currentScene).toBe(newScene);
  });

  it('update delegates to the current scene', () => {
    const manager = new SceneManager();
    const scene = makeScene();

    manager.changeScene(scene);
    manager.update(16.6);

    expect(scene.update).toHaveBeenCalledWith(16.6);
  });

  it('render delegates to the current scene', () => {
    const manager = new SceneManager();
    const scene = makeScene();

    manager.changeScene(scene);
    manager.render();

    expect(scene.render).toHaveBeenCalled();
  });

  it('destroy destroys the current scene and clears it', () => {
    const manager = new SceneManager();
    const scene = makeScene();

    manager.changeScene(scene);
    manager.destroy();

    expect(scene.destroy).toHaveBeenCalled();
    expect(manager.currentScene).toBeNull();
  });
});
