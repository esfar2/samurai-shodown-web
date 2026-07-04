import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Container } from 'pixi.js';

import { CharacterSelectScene } from '../../src/scenes/CharacterSelectScene';
import { GameScene } from '../../src/scenes/GameScene';
import { SceneManager } from '../../src/scenes/SceneManager';
import { InputBit } from '../../src/types/InputTypes';
import type { InputManager } from '../../src/InputManager';
import type { Scene } from '../../src/scenes/Scene';
import { HAOHMARU } from '../../src/characters/definitions/Haohmaru';
import { NAKORURU } from '../../src/characters/definitions/Nakoruru';

function makeInput(state = 0): InputManager {
  return {
    poll: vi.fn().mockReturnValue(state),
    destroy: vi.fn(),
  } as unknown as InputManager;
}

function makeMenuSceneFactory(): () => Scene {
  return vi.fn(() => ({
    update: vi.fn(),
    render: vi.fn(),
    destroy: vi.fn(),
  })) as unknown as () => Scene;
}

describe('CharacterSelectScene', () => {
  let stage: Container;
  let sceneManager: SceneManager;
  let createMenuScene: () => Scene;

  beforeEach(() => {
    stage = new Container();
    sceneManager = new SceneManager();
    createMenuScene = makeMenuSceneFactory();
  });

  afterEach(() => {
    sceneManager.destroy();
  });

  it('initializes with Haohmaru selected', () => {
    const scene = new CharacterSelectScene(
      stage,
      makeInput(),
      sceneManager,
      'arcade',
      createMenuScene,
    );

    expect(scene.getSelectedIndex()).toBe(0);
  });

  it('changes selection with RIGHT input', () => {
    const input = makeInput(InputBit.RIGHT);
    const scene = new CharacterSelectScene(
      stage,
      input,
      sceneManager,
      'arcade',
      createMenuScene,
    );

    scene.update(16);

    expect(scene.getSelectedIndex()).toBe(1);
  });

  it('changes selection with LEFT input and wraps around', () => {
    const input = makeInput(InputBit.LEFT);
    const scene = new CharacterSelectScene(
      stage,
      input,
      sceneManager,
      'arcade',
      createMenuScene,
    );

    scene.update(16);

    expect(scene.getSelectedIndex()).toBe(1);
  });

  it('wraps selection from last to first with RIGHT input', () => {
    const input = makeInput(InputBit.RIGHT);
    const scene = new CharacterSelectScene(
      stage,
      input,
      sceneManager,
      'arcade',
      createMenuScene,
    );

    (scene as unknown as { selectedIndex: number }).selectedIndex = 1;
    scene.update(16);

    expect(scene.getSelectedIndex()).toBe(0);
  });

  it('confirms selection and transitions to GameScene with chosen definitions', () => {
    const input = makeInput();
    vi.mocked(input.poll)
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(InputBit.LIGHT_SLASH);
    const scene = new CharacterSelectScene(
      stage,
      input,
      sceneManager,
      'vs',
      createMenuScene,
    );

    scene.update(16);
    scene.update(16);

    expect(sceneManager.currentScene).toBeInstanceOf(GameScene);
    const gameScene = sceneManager.currentScene as GameScene;
    const exposed = gameScene as unknown as {
      player1: { definition: typeof HAOHMARU };
      player2: { definition: typeof NAKORURU };
      mode: string;
    };
    expect(exposed.player1.definition).toBe(HAOHMARU);
    expect(exposed.player2.definition).toBe(NAKORURU);
    expect(exposed.mode).toBe('vs');
  });

  it('confirms Nakoruru selection and still assigns Nakoruru to player 2', () => {
    const input = makeInput();
    vi.mocked(input.poll)
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(InputBit.CONFIRM);
    const scene = new CharacterSelectScene(
      stage,
      input,
      sceneManager,
      'arcade',
      createMenuScene,
    );

    (scene as unknown as { selectedIndex: number }).selectedIndex = 1;
    scene.update(16);
    scene.update(16);

    const gameScene = sceneManager.currentScene as GameScene;
    const exposed = gameScene as unknown as {
      player1: { definition: typeof NAKORURU };
      player2: { definition: typeof NAKORURU };
    };
    expect(exposed.player1.definition).toBe(NAKORURU);
    expect(exposed.player2.definition).toBe(NAKORURU);
  });

  it('destroys its container when destroyed', () => {
    const scene = new CharacterSelectScene(
      stage,
      makeInput(),
      sceneManager,
      'practice',
      createMenuScene,
    );
    const container = (scene as unknown as { container: Container }).container;
    const removeSpy = vi.spyOn(container, 'removeFromParent');
    const destroySpy = vi.spyOn(container, 'destroy');

    scene.destroy();

    expect(removeSpy).toHaveBeenCalled();
    expect(destroySpy).toHaveBeenCalledWith({ children: true });
  });
});
