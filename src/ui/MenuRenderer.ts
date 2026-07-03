import { Container, Text } from 'pixi.js';
import { CONFIG } from '../config';

export class MenuRenderer {
  readonly container: Container;
  private readonly titleText: Text;
  private readonly itemTexts: Text[] = [];

  constructor(
    parent: Container,
    title: string,
    items: string[],
  ) {
    this.container = new Container();
    parent.addChild(this.container);

    this.titleText = new Text({
      text: title,
      style: {
        fontFamily: 'monospace',
        fontSize: 24,
        fill: 0xffffff,
      },
    });
    this.titleText.anchor.set(0.5);
    this.titleText.x = CONFIG.INTERNAL_WIDTH / 2;
    this.titleText.y = 50;
    this.container.addChild(this.titleText);

    items.forEach((item, index) => {
      const text = new Text({
        text: item,
        style: {
          fontFamily: 'monospace',
          fontSize: 16,
          fill: 0xaaaaaa,
        },
      });
      text.anchor.set(0.5);
      text.x = CONFIG.INTERNAL_WIDTH / 2;
      text.y = 90 + index * 24;
      this.container.addChild(text);
      this.itemTexts.push(text);
    });

    this.setSelected(0);
  }

  setSelected(index: number): void {
    this.itemTexts.forEach((text, i) => {
      text.style.fill = i === index ? 0xffff00 : 0xaaaaaa;
    });
  }

  destroy(): void {
    this.container.removeFromParent();
    this.container.destroy({ children: true });
  }
}
