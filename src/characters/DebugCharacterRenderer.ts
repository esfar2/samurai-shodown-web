import { Container, Graphics, Text } from 'pixi.js';

import type { Character } from './Character';
import { CharacterState } from '../types/CharacterTypes';

export class DebugCharacterRenderer {
  private readonly graphics: Graphics;
  private readonly nameLabel: Text;
  showDebug = false;

  constructor(private readonly container: Container, showDebug = false) {
    this.showDebug = showDebug;
    this.graphics = new Graphics();
    this.container.addChild(this.graphics);

    this.nameLabel = new Text({
      text: '',
      style: {
        fontFamily: 'monospace',
        fontSize: 10,
        fill: 0xf5f5f5,
        fontWeight: 'bold',
      },
    });
    this.nameLabel.anchor.set(0.5);
    this.container.addChild(this.nameLabel);
  }

  render(character: Character): void {
    this.graphics.clear();

    this.nameLabel.text = character.definition.name.toUpperCase();
    this.nameLabel.x = character.position.x;
    this.nameLabel.y = character.position.y - character.hurtbox.height - 18;

    this.drawSilhouette(character);

    if (this.showDebug) {
      this.drawDebug(character);
    }
  }

  private drawSilhouette(character: Character): void {
    const { x, y } = character.position;
    const w = character.hurtbox.width;
    const h = character.hurtbox.height;
    const halfW = w / 2;
    const color = character.color;

    // Head
    const headRadius = halfW * 0.55;
    const headY = y - h + headRadius + 2;

    // Body polygon: shoulders -> waist -> legs -> feet
    const shoulderY = y - h + headRadius * 2 + 2;
    const waistY = y - h * 0.55;
    const footY = y;

    const silhouettePath = [
      x - halfW * 0.85, shoulderY,
      x + halfW * 0.85, shoulderY,
      x + halfW * 0.55, waistY,
      x + halfW * 0.45, footY,
      x - halfW * 0.45, footY,
      x - halfW * 0.55, waistY,
    ];

    // Inner glow (slightly smaller, translucent)
    this.graphics.circle(x, headY, headRadius * 0.85);
    this.graphics.fill({ color, alpha: 0.25 });

    this.graphics.poly(silhouettePath);
    this.graphics.fill({ color, alpha: 0.2 });

    // Outline
    this.graphics.circle(x, headY, headRadius);
    this.graphics.stroke({ width: 2, color });

    this.graphics.poly(silhouettePath);
    this.graphics.stroke({ width: 2, color });

    // Facing indicator (small slash near head)
    const indicatorY = headY;
    const indicatorLength = 6;
    const direction = character.facing === 'right' ? 1 : -1;
    this.graphics.moveTo(x + direction * headRadius, indicatorY - 2);
    this.graphics.lineTo(x + direction * (headRadius + indicatorLength), indicatorY);
    this.graphics.stroke({ width: 2, color: 0xffffff });
  }

  private drawDebug(character: Character): void {
    // Hurtbox (green outline)
    this.graphics.rect(
      character.hurtbox.x,
      character.hurtbox.y,
      character.hurtbox.width,
      character.hurtbox.height,
    );
    this.graphics.stroke({ width: 1, color: 0x00ff00 });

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
