import { Container, Graphics } from 'pixi.js';

import { CONFIG } from '../config';
import type { Character } from './Character';
import { CharacterState } from '../types/CharacterTypes';

export class DebugCharacterRenderer {
  private readonly width = CONFIG.CHARACTER_WIDTH;
  private readonly height = CONFIG.CHARACTER_HEIGHT;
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

    // Hurtbox (green outline)
    this.graphics.rect(
      character.hurtbox.x,
      character.hurtbox.y,
      character.hurtbox.width,
      character.hurtbox.height,
    );
    this.graphics.stroke({ width: 1, color: 0x00ff00 });

    // Character body
    this.graphics.rect(
      character.position.x - halfWidth,
      character.position.y - this.height,
      this.width,
      this.height,
    );
    this.graphics.fill(this.color);

    // Facing indicator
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

    // Active hitboxes (yellow)
    for (const hitbox of character.activeHitboxes) {
      this.graphics.rect(hitbox.x, hitbox.y, hitbox.width, hitbox.height);
      this.graphics.fill(0xffff00);
    }

    // Block stun / guard indicator (blue shield above the head)
    if (this.isInBlockState(character)) {
      const shieldSize = 12;
      const shieldX = character.position.x - shieldSize / 2;
      const shieldY = character.position.y - this.height - shieldSize - 4;
      this.graphics.rect(shieldX, shieldY, shieldSize, shieldSize);
      this.graphics.fill(0x00ffff);
    }

    // Health bar
    const barWidth = this.width;
    const barHeight = 4;
    const barY = character.position.y - this.height - 8;
    const healthPercent = character.health / CONFIG.DEFAULT_HEALTH;

    this.graphics.rect(
      character.position.x - halfWidth,
      barY,
      barWidth,
      barHeight,
    );
    this.graphics.fill(0xff0000);

    this.graphics.rect(
      character.position.x - halfWidth,
      barY,
      barWidth * healthPercent,
      barHeight,
    );
    this.graphics.fill(0x00ff00);
  }

  private isInBlockState(character: Character): boolean {
    const state = character.stateMachine.currentState;
    return (
      state === CharacterState.BLOCK_STUN ||
      state === CharacterState.BLOCK_STAND ||
      state === CharacterState.BLOCK_CROUCH
    );
  }
}
