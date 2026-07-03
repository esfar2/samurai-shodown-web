import { Container, Text } from 'pixi.js';

import { CONFIG } from '../config';
import type { InputManager } from '../InputManager';
import { InputBit, isInputPressed } from '../types/InputTypes';
import { HAOHMARU } from '../characters/definitions/Haohmaru';
import { NAKORURU } from '../characters/definitions/Nakoruru';
import { GameScene } from './GameScene';
import type { GameMode } from './GameScene';
import type { SceneManager } from './SceneManager';
import type { Scene } from './Scene';
import type { CharacterDefinition } from '../characters/CharacterDefinition';

export class CharacterSelectScene implements Scene {
  private readonly container: Container;
  private readonly characters: CharacterDefinition[] = [HAOHMARU, NAKORURU];
  private readonly itemTexts: Text[] = [];
  private selectedIndex = 0;
  private prevInput = 0;
  private awaitingKeyRelease = true;

  constructor(
    stage: Container,
    private readonly input: InputManager,
    private readonly sceneManager: SceneManager,
    private readonly mode: GameMode,
    private readonly createMenuScene: () => Scene,
  ) {
    this.container = new Container();
    stage.addChild(this.container);

    const title = new Text({
      text: 'SELECT CHARACTER',
      style: {
        fontFamily: 'monospace',
        fontSize: 24,
        fill: 0xffffff,
      },
    });
    title.anchor.set(0.5);
    title.x = CONFIG.INTERNAL_WIDTH / 2;
    title.y = 40;
    this.container.addChild(title);

    this.characters.forEach((definition, index) => {
      const text = new Text({
        text: `${definition.name}\n${definition.archetype}`,
        style: {
          fontFamily: 'monospace',
          fontSize: 14,
          fill: 0xaaaaaa,
          align: 'center',
        },
      });
      text.anchor.set(0.5);
      text.x = CONFIG.INTERNAL_WIDTH / 4 + index * (CONFIG.INTERNAL_WIDTH / 2);
      text.y = 100;
      this.container.addChild(text);
      this.itemTexts.push(text);
    });

    const hint = new Text({
      text: 'LEFT/RIGHT: choose  LIGHT SLASH/ENTER: confirm',
      style: {
        fontFamily: 'monospace',
        fontSize: 10,
        fill: 0x888888,
      },
    });
    hint.anchor.set(0.5);
    hint.x = CONFIG.INTERNAL_WIDTH / 2;
    hint.y = 170;
    this.container.addChild(hint);

    this.updateSelection();
  }

  update(_dt: number): void {
    const state = this.input.poll();

    if (this.awaitingKeyRelease) {
      if (
        !isInputPressed(state, InputBit.LIGHT_SLASH) &&
        !isInputPressed(state, InputBit.CONFIRM)
      ) {
        this.awaitingKeyRelease = false;
      } else {
        this.prevInput = state;
        return;
      }
    }

    if (this.justPressed(state, InputBit.LEFT)) {
      this.selectedIndex =
        (this.selectedIndex - 1 + this.characters.length) % this.characters.length;
      this.updateSelection();
    }

    if (this.justPressed(state, InputBit.RIGHT)) {
      this.selectedIndex = (this.selectedIndex + 1) % this.characters.length;
      this.updateSelection();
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
    // Rendering is handled by the Text objects in the container.
  }

  destroy(): void {
    this.container.removeFromParent();
    this.container.destroy({ children: true });
  }

  getSelectedIndex(): number {
    return this.selectedIndex;
  }

  private updateSelection(): void {
    this.itemTexts.forEach((text, index) => {
      text.style.fill = index === this.selectedIndex ? 0xffff00 : 0xaaaaaa;
    });
  }

  private justPressed(state: number, bit: InputBit): boolean {
    return isInputPressed(state, bit) && !isInputPressed(this.prevInput, bit);
  }

  private confirm(): void {
    const p1Definition = this.characters[this.selectedIndex];
    const p2Definition = this.characters[(this.selectedIndex + 1) % this.characters.length];

    const parent = this.container.parent;
    if (parent === null) {
      return;
    }

    this.sceneManager.changeScene(
      new GameScene(
        parent,
        this.input,
        this.sceneManager,
        this.mode,
        this.createMenuScene,
        p1Definition,
        p2Definition,
      ),
    );
  }
}
