import { Container } from 'pixi.js';

import type { InputManager } from '../InputManager';
import { InputBit, isInputPressed } from '../types/InputTypes';
import { MenuRenderer } from '../ui/MenuRenderer';
import { GameScene } from './GameScene';
import type { SceneManager } from './SceneManager';
import type { Scene } from './Scene';

export class MenuScene implements Scene {
  private readonly items = ['Arcade', 'VS', 'Practice', 'Quit'];
  private selectedIndex = 0;
  private prevInput = 0;
  private readonly renderer: MenuRenderer;

  constructor(
    stage: Container,
    private readonly input: InputManager,
    private readonly sceneManager: SceneManager,
  ) {
    this.renderer = new MenuRenderer(stage, 'SAMURAI SHOWDOWN', this.items);
  }

  getSelectedIndex(): number {
    return this.selectedIndex;
  }

  update(_dt: number): void {
    const state = this.input.poll();

    if (this.justPressed(state, InputBit.DOWN)) {
      this.selectedIndex = (this.selectedIndex + 1) % this.items.length;
      this.renderer.setSelected(this.selectedIndex);
    }

    if (this.justPressed(state, InputBit.UP)) {
      this.selectedIndex =
        (this.selectedIndex - 1 + this.items.length) % this.items.length;
      this.renderer.setSelected(this.selectedIndex);
    }

    if (
      this.justPressed(state, InputBit.LIGHT_SLASH) ||
      this.justPressed(state, InputBit.CONFIRM)
    ) {
      this.confirm();
    }

    this.prevInput = state;
  }

  render(): void {
    // Rendering is handled by the MenuRenderer each frame.
  }

  destroy(): void {
    this.renderer.destroy();
  }

  private justPressed(state: number, bit: InputBit): boolean {
    return isInputPressed(state, bit) && !isInputPressed(this.prevInput, bit);
  }

  private confirm(): void {
    const selected = this.items[this.selectedIndex];
    const parent = this.renderer.container.parent;
    if (parent === null) {
      return;
    }

    switch (selected) {
      case 'Arcade':
        this.sceneManager.changeScene(
          new GameScene(
            parent,
            this.input,
            this.sceneManager,
            'arcade',
            () => new MenuScene(parent, this.input, this.sceneManager),
          ),
        );
        break;
      case 'VS':
        this.sceneManager.changeScene(
          new GameScene(
            parent,
            this.input,
            this.sceneManager,
            'vs',
            () => new MenuScene(parent, this.input, this.sceneManager),
          ),
        );
        break;
      case 'Practice':
        this.sceneManager.changeScene(
          new GameScene(
            parent,
            this.input,
            this.sceneManager,
            'practice',
            () => new MenuScene(parent, this.input, this.sceneManager),
          ),
        );
        break;
      case 'Quit':
        // eslint-disable-next-line no-alert
        window.alert('Thanks for playing!');
        break;
      default:
        break;
    }
  }
}
