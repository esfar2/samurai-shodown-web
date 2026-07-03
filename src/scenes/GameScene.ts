import { Container } from 'pixi.js';

import { CONFIG } from '../config';
import type { InputManager } from '../InputManager';
import { Character } from '../characters/Character';
import { DebugCharacterRenderer } from '../characters/DebugCharacterRenderer';
import { CollisionSystem } from '../combat/CollisionSystem';
import { RoundSystem } from '../combat/RoundSystem';
import { SimpleAI } from '../ai/SimpleAI';
import { HUD } from '../ui/HUD';
import { InputBit, InputState, isInputPressed } from '../types/InputTypes';
import type { SceneManager } from './SceneManager';
import type { Scene } from './Scene';
import type { CharacterDefinition } from '../characters/CharacterDefinition';

export type GameMode = 'arcade' | 'vs' | 'practice';

export class GameScene implements Scene {
  private readonly container: Container;
  private readonly player1: Character;
  private readonly player2: Character;
  private readonly player1Renderer: DebugCharacterRenderer;
  private readonly player2Renderer: DebugCharacterRenderer;
  private readonly collisionSystem: CollisionSystem;
  private readonly roundSystem: RoundSystem;
  private readonly hud: HUD;
  private readonly ai: SimpleAI;
  private readonly mode: GameMode;
  private readonly createMenuScene: () => Scene;
  private prevInput = 0;

  constructor(
    stage: Container,
    private readonly input: InputManager,
    private readonly sceneManager: SceneManager,
    mode: GameMode,
    createMenuScene: () => Scene,
    p1Definition: CharacterDefinition,
    p2Definition: CharacterDefinition,
    ai?: SimpleAI,
  ) {
    this.mode = mode;
    this.createMenuScene = createMenuScene;
    this.ai = ai ?? new SimpleAI();

    this.container = new Container();
    stage.addChild(this.container);

    this.player1 = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: p1Definition,
    });
    this.player2 = new Character({
      x: 240,
      y: CONFIG.GROUND_Y,
      facing: 'left',
      definition: p2Definition,
    });

    this.player1Renderer = new DebugCharacterRenderer(this.container);
    this.player2Renderer = new DebugCharacterRenderer(this.container);
    this.collisionSystem = new CollisionSystem();
    this.roundSystem = new RoundSystem({
      p1StartX: 80,
      p2StartX: 240,
    });
    this.hud = new HUD(this.container);
  }

  update(dt: number): void {
    const p1Input = this.input.poll();

    if (this.justPressed(p1Input, InputBit.BACK)) {
      this.returnToMenu();
      return;
    }

    let p2Input: InputState = p1Input;
    if (this.mode === 'arcade') {
      p2Input = this.ai.update(this.player1, this.player2, dt);
    } else if (this.mode === 'practice') {
      p2Input = 0;
    }

    if (this.roundSystem.state === 'fighting') {
      this.player1.update(p1Input, dt);
      this.player2.update(p2Input, dt);
      this.collisionSystem.checkBoth(this.player1, this.player2, p1Input, p2Input);
    }

    if (this.mode !== 'practice') {
      const previousRoundState = this.roundSystem.state;
      this.roundSystem.update(this.player1, this.player2, dt);

      if (
        previousRoundState !== 'fighting' &&
        this.roundSystem.state === 'fighting' &&
        (this.roundSystem.p1Rounds >= 2 || this.roundSystem.p2Rounds >= 2)
      ) {
        this.returnToMenu();
        return;
      }
    }

    this.hud.update(this.player1, this.player2, this.roundSystem);
    this.prevInput = p1Input;
  }

  render(): void {
    this.player1Renderer.render(this.player1);
    this.player2Renderer.render(this.player2);
  }

  destroy(): void {
    this.container.removeFromParent();
    this.container.destroy({ children: true });
  }

  private returnToMenu(): void {
    this.sceneManager.changeScene(this.createMenuScene());
  }

  private justPressed(state: InputState, bit: InputBit): boolean {
    return isInputPressed(state, bit) && !isInputPressed(this.prevInput, bit);
  }
}
