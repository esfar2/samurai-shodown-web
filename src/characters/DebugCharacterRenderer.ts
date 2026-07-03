import { Container, Graphics, Text } from 'pixi.js';

import type { Character } from './Character';
import { CharacterState } from '../types/CharacterTypes';

export class DebugCharacterRenderer {
  private readonly graphics: Graphics;
  private readonly nameLabel: Text;

  constructor(private readonly container: Container) {
    this.graphics = new Graphics();
    this.container.addChild(this.graphics);

    this.nameLabel = new Text({
      text: '',
      style: {
        fontFamily: 'monospace',
        fontSize: 10,
        fill: 0xffffff,
      },
    });
    this.nameLabel.anchor.set(0.5);
    this.container.addChild(this.nameLabel);
  }

  render(character: Character): void {
    this.graphics.clear();

    this.nameLabel.text = character.definition.name;
    this.nameLabel.x = character.position.x;
    this.nameLabel.y = character.position.y - character.hurtbox.height - 14;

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
      character.hurtbox.x,
      character.hurtbox.y,
      character.hurtbox.width,
      character.hurtbox.height,
    );
    this.graphics.fill(character.color);

    // Facing indicator
    const indicatorY = character.position.y - character.hurtbox.height / 2;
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
      const shieldY = character.position.y - character.hurtbox.height - shieldSize - 4;
      this.graphics.rect(shieldX, shieldY, shieldSize, shieldSize);
      this.graphics.fill(0x00ffff);
    }

    // Health bar
    const barWidth = character.hurtbox.width;
    const barHeight = 4;
    const barY = character.position.y - character.hurtbox.height - 8;
    const healthPercent = character.maxHealth > 0 ? character.health / character.maxHealth : 0;

    this.graphics.rect(character.hurtbox.x, barY, barWidth, barHeight);
    this.graphics.fill(0xff0000);

    this.graphics.rect(character.hurtbox.x, barY, barWidth * healthPercent, barHeight);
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
