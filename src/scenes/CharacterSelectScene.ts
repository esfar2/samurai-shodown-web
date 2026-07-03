import { Container, Graphics, Text } from 'pixi.js';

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
import { THEME, FONTS } from '../ui/Theme';

export class CharacterSelectScene implements Scene {
  private readonly container: Container;
  private readonly characters: CharacterDefinition[] = [HAOHMARU, NAKORURU];
  private readonly itemTexts: Text[] = [];
  private readonly itemGlows: Graphics[] = [];
  private readonly background: Graphics;
  private readonly titleText: Text;
  private readonly hintText: Text;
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

    this.background = new Graphics();
    this.drawBackground();
    this.container.addChild(this.background);

    this.titleText = new Text({
      text: 'SELECT CHARACTER',
      style: {
        fontFamily: FONTS.primary,
        fontSize: FONTS.titleSize,
        fill: THEME.ink,
        fontWeight: 'bold',
        dropShadow: {
          color: THEME.glow,
          blur: 8,
          distance: 0,
          alpha: 0.8,
          angle: 0,
        },
      },
    });
    this.titleText.anchor.set(0.5);
    this.titleText.x = CONFIG.INTERNAL_WIDTH / 2;
    this.titleText.y = 40;
    this.container.addChild(this.titleText);

    this.characters.forEach((definition, index) => {
      const x = CONFIG.INTERNAL_WIDTH / 4 + index * (CONFIG.INTERNAL_WIDTH / 2);

      const glow = new Graphics();
      this.container.addChild(glow);
      this.itemGlows.push(glow);

      const text = new Text({
        text: `${definition.name.toUpperCase()}\n${definition.archetype.toUpperCase()}`,
        style: {
          fontFamily: FONTS.primary,
          fontSize: 14,
          fill: THEME.accent,
          align: 'center',
          fontWeight: 'bold',
          letterSpacing: 1,
        },
      });
      text.anchor.set(0.5);
      text.x = x;
      text.y = 100;
      this.container.addChild(text);
      this.itemTexts.push(text);
    });

    this.hintText = new Text({
      text: 'LEFT/RIGHT: choose  LIGHT SLASH/ENTER: confirm',
      style: {
        fontFamily: FONTS.primary,
        fontSize: FONTS.menuHintSize,
        fill: THEME.muted,
      },
    });
    this.hintText.anchor.set(0.5);
    this.hintText.x = CONFIG.INTERNAL_WIDTH / 2;
    this.hintText.y = 170;
    this.container.addChild(this.hintText);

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
    // Rendering is handled by the Text/Graphics objects in the container.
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
      if (index === this.selectedIndex) {
        text.style.fill = THEME.ink;
        text.style.dropShadow = {
          color: THEME.glow,
          blur: 6,
          distance: 0,
          alpha: 0.9,
          angle: 0,
        };
        text.scale.set(1.15);
      } else {
        text.style.fill = THEME.accent;
        text.style.dropShadow = false;
        text.scale.set(1);
      }
    });

    this.itemGlows.forEach((glow, index) => {
      glow.clear();
      if (index === this.selectedIndex) {
        const text = this.itemTexts[index];
        const lineCount = text.text.split('\n').length;
        const longestLine = Math.max(...text.text.split('\n').map((line) => line.length));
        const width = longestLine * (text.style.fontSize as number) * 0.58 + 16;
        const height = lineCount * (text.style.fontSize as number) * 1.15 + 8;
        glow.rect(text.x - width / 2, text.y - height / 2, width, height);
        glow.stroke({ width: 2, color: THEME.glow });
        glow.fill({ color: THEME.glow, alpha: 0.12 });
      }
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

  private drawBackground(): void {
    const { INTERNAL_WIDTH: w, INTERNAL_HEIGHT: h } = CONFIG;

    this.background.clear();
    this.background.rect(0, 0, w, h);
    this.background.fill(THEME.background);

    const steps = 12;
    for (let i = 0; i < steps; i += 1) {
      const ratio = i / steps;
      const alpha = 0.05 * (1 - ratio);
      const inset = ratio * Math.min(w, h) * 0.4;
      this.background.rect(inset, inset, w - inset * 2, h - inset * 2);
      this.background.fill({ color: THEME.danger, alpha });
    }

    for (let i = 0; i < h / 2; i += 4) {
      const ratio = i / (h / 2);
      const alpha = 0.015 * (1 - ratio);
      this.background.rect(0, h - i, w, 4);
      this.background.fill({ color: THEME.glow, alpha });
    }
  }
}
