import { Container, Graphics } from 'pixi.js';

import type { Character } from './Character';

export class DebugCharacterRenderer {
  private readonly width = 32;
  private readonly height = 64;
  private readonly graphics: Graphics;

  constructor(
    private readonly container: Container,
    private readonly color: number,
  ) {
    this.graphics = new Graphics();
    this.container.addChild(this.graphics);
  }

  render(character: Character): void {
    const halfWidth = this.width / 2;

    this.graphics.clear();

    this.graphics.rect(
      character.position.x - halfWidth,
      character.position.y - this.height,
      this.width,
      this.height,
    );
    this.graphics.fill(this.color);

    const indicatorY = character.position.y - this.height / 2;
    const indicatorLength = 12;
    const indicatorX = character.position.x;
    const direction = character.facing === 'right' ? 1 : -1;

    const tailX = indicatorX - indicatorLength * direction;
    const headX = indicatorX + indicatorLength * direction;

    this.graphics.moveTo(tailX, indicatorY);
    this.graphics.lineTo(headX, indicatorY);
    this.graphics.moveTo(headX, indicatorY);
    this.graphics.lineTo(headX - 5 * direction, indicatorY - 4);
    this.graphics.moveTo(headX, indicatorY);
    this.graphics.lineTo(headX - 5 * direction, indicatorY + 4);
    this.graphics.stroke({ width: 2, color: 0xffffff });
  }
}
