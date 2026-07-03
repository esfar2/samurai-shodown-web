import { Container, Graphics, Text } from 'pixi.js';

import { CONFIG } from '../config';
import type { Character } from '../characters/Character';
import type { RoundSystem } from '../combat/RoundSystem';

export class HUD {
  readonly container: Container;
  readonly maxHealthBarWidth = 100;
  readonly healthBarHeight = 8;
  readonly p1HealthFill: Graphics;
  readonly p2HealthFill: Graphics;
  readonly timerText: Text;
  readonly winOverlay: Text;

  constructor(private readonly stage: Container) {
    this.container = new Container();
    this.stage.addChild(this.container);

    const padding = 10;
    const top = 10;

    // P1 health bar (top-left)
    const p1Background = new Graphics();
    p1Background.rect(padding, top, this.maxHealthBarWidth, this.healthBarHeight);
    p1Background.fill(0xff0000);
    this.container.addChild(p1Background);

    this.p1HealthFill = new Graphics();
    this.p1HealthFill.rect(padding, top, this.maxHealthBarWidth, this.healthBarHeight);
    this.p1HealthFill.fill(0x00ff00);
    this.container.addChild(this.p1HealthFill);

    // P2 health bar (top-right)
    const p2X = CONFIG.INTERNAL_WIDTH - padding - this.maxHealthBarWidth;
    const p2Background = new Graphics();
    p2Background.rect(p2X, top, this.maxHealthBarWidth, this.healthBarHeight);
    p2Background.fill(0xff0000);
    this.container.addChild(p2Background);

    this.p2HealthFill = new Graphics();
    this.p2HealthFill.rect(p2X, top, this.maxHealthBarWidth, this.healthBarHeight);
    this.p2HealthFill.fill(0x00ff00);
    this.container.addChild(this.p2HealthFill);

    // Timer
    this.timerText = new Text({
      text: String(CONFIG.ROUND_TIME),
      style: {
        fontFamily: 'monospace',
        fontSize: 14,
        fill: 0xffffff,
      },
    });
    this.timerText.anchor.set(0.5, 0);
    this.timerText.x = CONFIG.INTERNAL_WIDTH / 2;
    this.timerText.y = top;
    this.container.addChild(this.timerText);

    // Win overlay
    this.winOverlay = new Text({
      text: '',
      style: {
        fontFamily: 'monospace',
        fontSize: 24,
        fill: 0xffff00,
      },
    });
    this.winOverlay.anchor.set(0.5);
    this.winOverlay.x = CONFIG.INTERNAL_WIDTH / 2;
    this.winOverlay.y = CONFIG.INTERNAL_HEIGHT / 2;
    this.winOverlay.visible = false;
    this.container.addChild(this.winOverlay);
  }

  update(player1: Character, player2: Character, roundSystem: RoundSystem): void {
    const p1Percent = player1.health / CONFIG.DEFAULT_HEALTH;
    const p2Percent = player2.health / CONFIG.DEFAULT_HEALTH;

    this.p1HealthFill.scale.x = Math.max(0, p1Percent);
    this.p2HealthFill.scale.x = Math.max(0, p2Percent);

    const secondsRemaining = Math.max(0, Math.ceil(roundSystem.timer / CONFIG.FPS));
    this.timerText.text = String(secondsRemaining);

    if (roundSystem.state === 'fighting') {
      this.winOverlay.visible = false;
      this.winOverlay.text = '';
    } else if (roundSystem.winner === 1) {
      this.winOverlay.text = 'P1 WINS';
      this.winOverlay.visible = true;
    } else if (roundSystem.winner === 2) {
      this.winOverlay.text = 'P2 WINS';
      this.winOverlay.visible = true;
    } else {
      this.winOverlay.text = 'DRAW';
      this.winOverlay.visible = true;
    }
  }
}
