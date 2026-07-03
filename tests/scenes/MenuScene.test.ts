import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Container } from 'pixi.js';

import { MenuScene } from '../../src/scenes/MenuScene';
import { CharacterSelectScene } from '../../src/scenes/CharacterSelectScene';
import { SceneManager } from '../../src/scenes/SceneManager';
import { InputBit } from '../../src/types/InputTypes';
import type { InputManager } from '../../src/InputManager';

function makeInput(state = 0): InputManager {
  return {
    poll: vi.fn().mockReturnValue(state),
    destroy: vi.fn(),
  } as unknown as InputManager;
}

describe('MenuScene', () => {
  let stage: Container;
  let sceneManager: SceneManager;
  let scene: MenuScene;

  beforeEach(() => {
    stage = new Container();
    sceneManager = new SceneManager();
  });

  afterEach(() => {
    const renderer = scene
      ? (scene as unknown as { renderer: { container: { destroyed: boolean }; destroy: () => void } }).renderer
      : null;
    if (renderer && !renderer.container.destroyed) {
      scene.destroy();
    }

    const current = sceneManager.currentScene;
    if (current && current !== scene) {
      const selectSceneContainer = (current as unknown as { container?: { destroyed: boolean }; destroy: () => void }).container;
      if (!selectSceneContainer || !selectSceneContainer.destroyed) {
        current.destroy();
      }
    }
  });

  it('initializes with the first item selected', () => {
    scene = new MenuScene(stage, makeInput(), sceneManager);

    expect(scene.getSelectedIndex()).toBe(0);
  });

  it('moves the selection down on DOWN input', () => {
    const input = makeInput(InputBit.DOWN);
    scene = new MenuScene(stage, input, sceneManager);

    scene.update(16);

    expect(scene.getSelectedIndex()).toBe(1);
  });

  it('moves the selection up on UP input', () => {
    const input = makeInput(InputBit.UP);
    scene = new MenuScene(stage, input, sceneManager);
    scene.update(16);

    expect(scene.getSelectedIndex()).toBe(3);
  });

  it('wraps the selection from last to first on DOWN input', () => {
    const input = makeInput(InputBit.DOWN);
    scene = new MenuScene(stage, input, sceneManager);

    (scene as unknown as { selectedIndex: number }).selectedIndex = 3;
    scene.update(16);

    expect(scene.getSelectedIndex()).toBe(0);
  });

  it('confirms Arcade and transitions to a CharacterSelectScene in arcade mode', () => {
    const input = makeInput(InputBit.LIGHT_SLASH);
    scene = new MenuScene(stage, input, sceneManager);

    scene.update(16);

    expect(sceneManager.currentScene).toBeInstanceOf(CharacterSelectScene);
    const selectScene = sceneManager.currentScene as CharacterSelectScene;
    expect((selectScene as unknown as { mode: string }).mode).toBe('arcade');
  });

  it('confirms VS and transitions to a CharacterSelectScene in vs mode', () => {
    const input = makeInput(InputBit.LIGHT_SLASH);
    scene = new MenuScene(stage, input, sceneManager);

    (scene as unknown as { selectedIndex: number }).selectedIndex = 1;
    scene.update(16);

    expect(sceneManager.currentScene).toBeInstanceOf(CharacterSelectScene);
    const selectScene = sceneManager.currentScene as CharacterSelectScene;
    expect((selectScene as unknown as { mode: string }).mode).toBe('vs');
  });

  it('confirms Practice and transitions to a CharacterSelectScene in practice mode', () => {
    const input = makeInput(InputBit.CONFIRM);
    scene = new MenuScene(stage, input, sceneManager);

    (scene as unknown as { selectedIndex: number }).selectedIndex = 2;
    scene.update(16);

    expect(sceneManager.currentScene).toBeInstanceOf(CharacterSelectScene);
    const selectScene = sceneManager.currentScene as CharacterSelectScene;
    expect((selectScene as unknown as { mode: string }).mode).toBe('practice');
  });

  it('confirms Quit and shows an alert', () => {
    const input = makeInput(InputBit.CONFIRM);
    scene = new MenuScene(stage, input, sceneManager);
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});

    (scene as unknown as { selectedIndex: number }).selectedIndex = 3;
    scene.update(16);

    expect(alertSpy).toHaveBeenCalledWith('Thanks for playing!');
    expect(sceneManager.currentScene).toBeNull();

    alertSpy.mockRestore();
  });

  it('destroys its renderer when destroyed', () => {
    scene = new MenuScene(stage, makeInput(), sceneManager);
    const renderer = (scene as unknown as { renderer: { destroy: () => void } })
      .renderer;
    const destroySpy = vi.spyOn(renderer, 'destroy');

    scene.destroy();

    expect(destroySpy).toHaveBeenCalled();
  });

  it('uses theme accent for unselected items and ink for the selected item', () => {
    scene = new MenuScene(stage, makeInput(), sceneManager);
    const renderer = (scene as unknown as { renderer: { itemTexts: Array<{ style: { fill: number | string; dropShadow?: unknown } }> } }).renderer;

    expect(renderer.itemTexts[0].style.fill).toBe(0xf5f5f5);
    expect(renderer.itemTexts[1].style.fill).toBe(0xc9a227);
    expect(renderer.itemTexts[0].style.dropShadow).toBeDefined();
  });
});
