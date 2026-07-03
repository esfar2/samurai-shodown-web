import { Container, Graphics } from 'pixi.js';

import type { Character } from './Character';

export class DebugCharacterRenderer {
  private readonly width = 32;
  private readonly height = 64;

  constructor(
    private readonly container: Container,
    private readonly color: number,
  ) {}

  render(character: Character): void {
    const graphics = new Graphics();
    const halfWidth = this.width / 2;

    graphics.rect(
      character.position.x - halfWidth,
      character.position.y - this.height,
      this.width,
      this.height,
    );
    graphics.fill(this.color);

    const indicatorY = character.position.y - this.height / 2;
    const indicatorLength = 12;
    const indicatorX = character.position.x;
    const direction = character.facing === 'right' ? 1 : -1;

    const tailX = indicatorX - indicatorLength * direction;
    const headX = indicatorX + indicatorLength * direction;

    graphics.moveTo(tailX, indicatorY);
    graphics.lineTo(headX, indicatorY);
    graphics.moveTo(headX, indicatorY);
    graphics.lineTo(headX - 5 * direction, indicatorY - 4);
    graphics.moveTo(headX, indicatorY);
    graphics.lineTo(headX - 5 * direction, indicatorY + 4);
    graphics.stroke({ width: 2, color: 0xffffff });

    this.container.addChild(graphics);
  }
}
