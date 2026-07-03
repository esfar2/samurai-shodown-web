import { Container, Graphics, Text } from 'pixi.js';
import { CONFIG } from '../config';
import { THEME, FONTS } from './Theme';

export class MenuRenderer {
  readonly container: Container;
  private readonly titleText: Text;
  private readonly itemTexts: Text[] = [];
  private readonly background: Graphics;

  constructor(
    parent: Container,
    title: string,
    items: string[],
  ) {
    this.container = new Container();
    parent.addChild(this.container);

    this.background = new Graphics();
    this.drawBackground();
    this.container.addChild(this.background);

    this.titleText = new Text({
      text: title,
      style: {
        fontFamily: FONTS.primary,
        fontSize: FONTS.titleSize,
        fill: THEME.ink,
        fontWeight: 'bold',
        align: 'center',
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
    this.titleText.y = 50;
    this.container.addChild(this.titleText);

    items.forEach((item, index) => {
      const text = new Text({
        text: item.toUpperCase(),
        style: {
          fontFamily: FONTS.primary,
          fontSize: FONTS.menuItemSize,
          fill: THEME.accent,
          fontWeight: 'bold',
          letterSpacing: 1,
        },
      });
      text.anchor.set(0.5);
      text.x = CONFIG.INTERNAL_WIDTH / 2;
      text.y = 90 + index * 26;
      this.container.addChild(text);
      this.itemTexts.push(text);
    });

    this.setSelected(0);
  }

  setSelected(index: number): void {
    this.itemTexts.forEach((text, i) => {
      if (i === index) {
        text.style.fill = THEME.ink;
        text.style.dropShadow = {
          color: THEME.glow,
          blur: 6,
          distance: 0,
          alpha: 0.9,
          angle: 0,
        };
      } else {
        text.style.fill = THEME.accent;
        text.style.dropShadow = false;
      }
    });
  }

  destroy(): void {
    this.container.removeFromParent();
    this.container.destroy({ children: true });
  }

  private drawBackground(): void {
    const { INTERNAL_WIDTH: w, INTERNAL_HEIGHT: h } = CONFIG;

    this.background.clear();
    this.background.rect(0, 0, w, h);
    this.background.fill(THEME.background);

    // Red/orange vignette
    const steps = 12;
    for (let i = 0; i < steps; i += 1) {
      const ratio = i / steps;
      const alpha = 0.06 * (1 - ratio);
      const inset = ratio * Math.min(w, h) * 0.4;
      this.background.rect(inset, inset, w - inset * 2, h - inset * 2);
      this.background.fill({ color: THEME.danger, alpha });
    }

    // Bottom glow
    for (let i = 0; i < h / 2; i += 4) {
      const ratio = i / (h / 2);
      const alpha = 0.02 * (1 - ratio);
      this.background.rect(0, h - i, w, 4);
      this.background.fill({ color: THEME.glow, alpha });
    }
  }
}
