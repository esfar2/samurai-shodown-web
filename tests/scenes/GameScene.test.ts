import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Container } from 'pixi.js';

import { GameScene } from '../../src/scenes/GameScene';
import { SceneManager } from '../../src/scenes/SceneManager';
import { SimpleAI } from '../../src/ai/SimpleAI';
import { InputBit, type InputState } from '../../src/types/InputTypes';
import { CONFIG } from '../../src/config';
import { HAOHMARU } from '../../src/characters/definitions/Haohmaru';
import { NAKORURU } from '../../src/characters/definitions/Nakoruru';
import type { InputManager } from '../../src/InputManager';
import type { Scene } from '../../src/scenes/Scene';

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

describe('GameScene', () => {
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

  it('can be created for arcade mode', () => {
    const scene = new GameScene(
      stage,
      makeInput(),
      sceneManager,
      'arcade',
      createMenuScene,
      HAOHMARU,
      NAKORURU,
    );

    expect(scene).toBeDefined();
    expect((scene as unknown as { mode: string }).mode).toBe('arcade');
  });

  it('can be created for vs mode', () => {
    const scene = new GameScene(
      stage,
      makeInput(),
      sceneManager,
      'vs',
      createMenuScene,
      HAOHMARU,
      NAKORURU,
    );

    expect(scene).toBeDefined();
    expect((scene as unknown as { mode: string }).mode).toBe('vs');
  });

  it('can be created for practice mode', () => {
    const scene = new GameScene(
      stage,
      makeInput(),
      sceneManager,
      'practice',
      createMenuScene,
      HAOHMARU,
      NAKORURU,
    );

    expect(scene).toBeDefined();
    expect((scene as unknown as { mode: string }).mode).toBe('practice');
  });

  it('creates characters based on chosen definitions', () => {
    const scene = new GameScene(
      stage,
      makeInput(),
      sceneManager,
      'vs',
      createMenuScene,
      NAKORURU,
      HAOHMARU,
    );

    const exposed = scene as unknown as {
      player1: { definition: typeof NAKORURU };
      player2: { definition: typeof HAOHMARU };
    };
    expect(exposed.player1.definition).toBe(NAKORURU);
    expect(exposed.player2.definition).toBe(HAOHMARU);
  });

  it('returns to the menu scene on BACK input', () => {
    const input = makeInput();
    const scene = new GameScene(
      stage,
      input,
      sceneManager,
      'vs',
      createMenuScene,
      HAOHMARU,
      NAKORURU,
    );
    sceneManager.changeScene(scene);

    vi.mocked(input.poll).mockReturnValueOnce(0).mockReturnValueOnce(InputBit.BACK);

    scene.update(CONFIG.FRAME_TIME);
    expect(sceneManager.currentScene).toBe(scene);

    scene.update(CONFIG.FRAME_TIME);

    expect(createMenuScene).toHaveBeenCalled();
    expect(sceneManager.currentScene).not.toBe(scene);
  });

  it('transitions to the menu scene without double-destroying', () => {
    const input = makeInput();
    const scene = new GameScene(
      stage,
      input,
      sceneManager,
      'vs',
      createMenuScene,
      HAOHMARU,
      NAKORURU,
    );
    sceneManager.changeScene(scene);
    const destroySpy = vi.spyOn(scene, 'destroy');

    vi.mocked(input.poll).mockReturnValueOnce(0).mockReturnValueOnce(InputBit.BACK);

    scene.update(CONFIG.FRAME_TIME);
    scene.update(CONFIG.FRAME_TIME);

    expect(destroySpy).toHaveBeenCalledTimes(1);
    expect(sceneManager.currentScene).not.toBe(scene);
  });

  it('uses the CPU input for player 2 in arcade mode', () => {
    const input = makeInput(0);
    const cpuInput = InputBit.RIGHT;
    const fakeAI = {
      update: vi.fn().mockReturnValue(cpuInput),
    } as unknown as SimpleAI;

    const scene = new GameScene(
      stage,
      input,
      sceneManager,
      'arcade',
      createMenuScene,
      HAOHMARU,
      NAKORURU,
      fakeAI,
    );

    const exposed = scene as unknown as {
      player1: { update: () => void };
      player2: { update: () => void };
    };
    const player1UpdateSpy = vi.spyOn(exposed.player1, 'update');
    const player2UpdateSpy = vi.spyOn(exposed.player2, 'update');

    scene.update(CONFIG.FRAME_TIME);

    expect(player1UpdateSpy).toHaveBeenCalledWith(0, CONFIG.FRAME_TIME);
    expect(player2UpdateSpy).toHaveBeenCalledWith(cpuInput, CONFIG.FRAME_TIME);
  });

  it('uses a separate input manager for player 2 in vs mode', () => {
    const input = makeInput(InputBit.LEFT);
    const scene = new GameScene(
      stage,
      input,
      sceneManager,
      'vs',
      createMenuScene,
      HAOHMARU,
      NAKORURU,
    );
    sceneManager.changeScene(scene);

    const exposed = scene as unknown as {
      player2: { update: () => void };
      p2InputManager: { poll: () => InputState };
    };
    const player2UpdateSpy = vi.spyOn(exposed.player2, 'update');
    const p2PollSpy = vi.spyOn(exposed.p2InputManager, 'poll');

    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Numpad6' }));
    scene.update(CONFIG.FRAME_TIME);

    expect(p2PollSpy).toHaveBeenCalled();
    expect(player2UpdateSpy).toHaveBeenCalledWith(InputBit.RIGHT, CONFIG.FRAME_TIME);
  });

  it('keeps player 2 passive in practice mode', () => {
    const input = makeInput(InputBit.LEFT);
    const scene = new GameScene(
      stage,
      input,
      sceneManager,
      'practice',
      createMenuScene,
      HAOHMARU,
      NAKORURU,
    );

    const exposed = scene as unknown as {
      player2: { update: () => void };
    };
    const player2UpdateSpy = vi.spyOn(exposed.player2, 'update');

    scene.update(CONFIG.FRAME_TIME);

    expect(player2UpdateSpy).toHaveBeenCalledWith(0, CONFIG.FRAME_TIME);
  });

  it('does not update the round system in practice mode', () => {
    const input = makeInput(0);
    const scene = new GameScene(
      stage,
      input,
      sceneManager,
      'practice',
      createMenuScene,
      HAOHMARU,
      NAKORURU,
    );

    const roundSystem = (scene as unknown as { roundSystem: { state: string; timer: number } }).roundSystem;
    roundSystem.state = 'ko';
    roundSystem.timer = 100;

    scene.update(CONFIG.FRAME_TIME);

    expect(roundSystem.state).toBe('ko');
    expect(roundSystem.timer).toBe(100);
  });

  it('returns to the menu after a match-winning round reset', () => {
    const input = makeInput(0);
    const scene = new GameScene(
      stage,
      input,
      sceneManager,
      'vs',
      createMenuScene,
      HAOHMARU,
      NAKORURU,
    );
    sceneManager.changeScene(scene);

    const exposed = scene as unknown as {
      roundSystem: {
        p1Rounds: number;
        state: string;
      };
      player2: { health: number };
    };

    exposed.roundSystem.p1Rounds = 1;
    exposed.player2.health = 0;

    scene.update(CONFIG.FRAME_TIME);
    expect(exposed.roundSystem.state).toBe('ko');
    expect(exposed.roundSystem.p1Rounds).toBe(2);

    scene.update(CONFIG.ROUND_RESET_DELAY + CONFIG.FRAME_TIME * 10);

    expect(createMenuScene).toHaveBeenCalled();
    expect(sceneManager.currentScene).not.toBe(scene);
  });

  it('renders both characters', () => {
    const scene = new GameScene(
      stage,
      makeInput(),
      sceneManager,
      'vs',
      createMenuScene,
      HAOHMARU,
      NAKORURU,
    );

    const exposed = scene as unknown as {
      player1Renderer: { render: () => void };
      player2Renderer: { render: () => void };
    };
    const player1RenderSpy = vi.spyOn(exposed.player1Renderer, 'render');
    const player2RenderSpy = vi.spyOn(exposed.player2Renderer, 'render');

    scene.render();

    expect(player1RenderSpy).toHaveBeenCalled();
    expect(player2RenderSpy).toHaveBeenCalled();
  });
});
