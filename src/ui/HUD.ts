import { Container, Graphics, Text } from 'pixi.js';

import { CONFIG } from '../config';
import { THEME, FONTS } from './Theme';
import type { Character } from '../characters/Character';
import type { RoundSystem, RoundState } from '../combat/RoundSystem';

export class HUD {
  readonly container: Container;
  readonly maxHealthBarWidth = 100;
  readonly healthBarHeight = 10;
  readonly p1HealthFill: Graphics;
  readonly p2HealthFill: Graphics;
  readonly p1PowFill: Graphics;
  readonly p2PowFill: Graphics;
  readonly timerText: Text;
  readonly winOverlay: Text;
  readonly p1RoundTicks: Graphics;
  readonly p2RoundTicks: Graphics;
  readonly p1NameText: Text;
  readonly p2NameText: Text;
  readonly announceText: Text;

  private readonly p1Frame: Graphics;
  private readonly p2Frame: Graphics;
  private readonly p1Segments: Graphics;
  private readonly p2Segments: Graphics;
  private readonly timerGlow: Text;
  private announceTimer = 0;
  private previousRoundState: RoundState = 'fighting';

  constructor(private readonly stage: Container) {
    this.container = new Container();
    this.stage.addChild(this.container);

    const padding = 10;
    const top = 10;

    // Player names
    this.p1NameText = new Text({
      text: '',
      style: {
        fontFamily: FONTS.primary,
        fontSize: FONTS.hudNameSize,
        fill: THEME.ink,
        fontWeight: 'bold',
        letterSpacing: 1,
      },
    });
    this.p1NameText.anchor.set(0, 1);
    this.p1NameText.x = padding;
    this.p1NameText.y = top - 2;
    this.container.addChild(this.p1NameText);

    this.p2NameText = new Text({
      text: '',
      style: {
        fontFamily: FONTS.primary,
        fontSize: FONTS.hudNameSize,
        fill: THEME.ink,
        fontWeight: 'bold',
        letterSpacing: 1,
      },
    });
    this.p2NameText.anchor.set(1, 1);
    this.p2NameText.x = CONFIG.INTERNAL_WIDTH - padding;
    this.p2NameText.y = top - 2;
    this.container.addChild(this.p2NameText);

    // Health bar frames (angular metallic)
    this.p1Frame = new Graphics();
    this.container.addChild(this.p1Frame);

    this.p2Frame = new Graphics();
    this.container.addChild(this.p2Frame);

    // Health fills
    this.p1HealthFill = new Graphics();
    this.container.addChild(this.p1HealthFill);

    this.p2HealthFill = new Graphics();
    this.container.addChild(this.p2HealthFill);

    // POW gauges
    this.p1PowFill = new Graphics();
    this.container.addChild(this.p1PowFill);

    this.p2PowFill = new Graphics();
    this.container.addChild(this.p2PowFill);

    // Segmented ticks overlaid on bars
    this.p1Segments = new Graphics();
    this.container.addChild(this.p1Segments);

    this.p2Segments = new Graphics();
    this.container.addChild(this.p2Segments);

    // Round win ticks
    this.p1RoundTicks = new Graphics();
    this.p1RoundTicks.x = padding;
    this.p1RoundTicks.y = top + this.healthBarHeight + 4;
    this.container.addChild(this.p1RoundTicks);

    this.p2RoundTicks = new Graphics();
    this.p2RoundTicks.y = top + this.healthBarHeight + 4;
    this.container.addChild(this.p2RoundTicks);

    // Timer glow (slightly larger, low-alpha duplicate behind)
    this.timerGlow = new Text({
      text: String(CONFIG.ROUND_TIME),
      style: {
        fontFamily: FONTS.primary,
        fontSize: FONTS.hudTimerSize,
        fill: { color: THEME.glow, alpha: 0.35 },
      },
    });
    this.timerGlow.anchor.set(0.5, 0);
    this.timerGlow.x = CONFIG.INTERNAL_WIDTH / 2;
    this.timerGlow.y = top - 4;
    this.container.addChild(this.timerGlow);

    // Timer
    this.timerText = new Text({
      text: String(CONFIG.ROUND_TIME),
      style: {
        fontFamily: FONTS.primary,
        fontSize: FONTS.hudTimerSize,
        fill: THEME.timer,
        fontWeight: 'bold',
        dropShadow: {
          color: THEME.glow,
          blur: 4,
          distance: 0,
          alpha: 0.6,
        },
      },
    });
    this.timerText.anchor.set(0.5, 0);
    this.timerText.x = CONFIG.INTERNAL_WIDTH / 2;
    this.timerText.y = top - 4;
    this.container.addChild(this.timerText);

    // Announcement text (ROUND 1 / FIGHT!)
    this.announceText = new Text({
      text: '',
      style: {
        fontFamily: FONTS.primary,
        fontSize: FONTS.announceSize,
        fill: THEME.ink,
        fontWeight: 'bold',
        align: 'center',
        dropShadow: {
          color: THEME.glow,
          blur: 6,
          distance: 0,
          alpha: 0.8,
        },
      },
    });
    this.announceText.anchor.set(0.5);
    this.announceText.x = CONFIG.INTERNAL_WIDTH / 2;
    this.announceText.y = CONFIG.INTERNAL_HEIGHT * 0.35;
    this.announceText.visible = false;
    this.container.addChild(this.announceText);

    // Win overlay
    this.winOverlay = new Text({
      text: '',
      style: {
        fontFamily: FONTS.primary,
        fontSize: FONTS.overlaySize,
        fill: THEME.ko,
        fontWeight: 'bold',
        align: 'center',
        dropShadow: {
          color: 0x000000,
          blur: 4,
          distance: 2,
          alpha: 0.8,
        },
      },
    });
    this.winOverlay.anchor.set(0.5);
    this.winOverlay.x = CONFIG.INTERNAL_WIDTH / 2;
    this.winOverlay.y = CONFIG.INTERNAL_HEIGHT / 2;
    this.winOverlay.visible = false;
    this.container.addChild(this.winOverlay);

    this.drawFrames();
  }

  update(
    player1: Character,
    player2: Character,
    roundSystem: RoundSystem,
    koVisible = true,
  ): void {
    const padding = 10;
    const top = 10;
    const p1Percent = Math.max(0, player1.maxHealth > 0 ? player1.health / player1.maxHealth : 0);
    const p2Percent = Math.max(0, player2.maxHealth > 0 ? player2.health / player2.maxHealth : 0);

    this.p1NameText.text = player1.definition.name.toUpperCase();
    this.p2NameText.text = player2.definition.name.toUpperCase();

    const healthColorP1 = p1Percent <= 0.25 ? THEME.healthLow : THEME.healthP1;
    const healthColorP2 = p2Percent <= 0.25 ? THEME.healthLow : THEME.healthP2;

    this.p1HealthFill.clear();
    this.p1HealthFill.rect(padding, top, this.maxHealthBarWidth * p1Percent, this.healthBarHeight);
    this.p1HealthFill.fill(healthColorP1);

    const p2X = CONFIG.INTERNAL_WIDTH - padding - this.maxHealthBarWidth;
    const p2FillWidth = this.maxHealthBarWidth * p2Percent;
    this.p2HealthFill.clear();
    this.p2HealthFill.rect(p2X + this.maxHealthBarWidth - p2FillWidth, top, p2FillWidth, this.healthBarHeight);
    this.p2HealthFill.fill(healthColorP2);

    this.drawPowGauges(player1, player2, top + this.healthBarHeight + 2);

    this.drawSegments();
    this.drawRoundTicks(roundSystem);

    const secondsRemaining = Math.max(0, Math.ceil(roundSystem.timer / CONFIG.FPS));
    this.timerText.text = String(secondsRemaining);
    this.timerGlow.text = String(secondsRemaining);

    this.updateAnnouncements(roundSystem);

    if (roundSystem.state === 'fighting') {
      this.winOverlay.visible = false;
      this.winOverlay.text = '';
    } else if (roundSystem.state === 'ko' && !koVisible) {
      this.winOverlay.visible = false;
      this.winOverlay.text = '';
    } else {
      const winnerText = this.winnerText(roundSystem.winner);
      if (roundSystem.state === 'ko') {
        this.winOverlay.text = `K.O.\n${winnerText}`;
      } else if (roundSystem.state === 'timeover') {
        this.winOverlay.text = `TIME OVER\n${winnerText}`;
      } else {
        this.winOverlay.text = winnerText;
      }
      this.winOverlay.visible = true;
    }

    this.previousRoundState = roundSystem.state;
  }

  private updateAnnouncements(roundSystem: RoundSystem): void {
    if (
      this.previousRoundState !== 'fighting' &&
      roundSystem.state === 'fighting' &&
      roundSystem.p1Rounds + roundSystem.p2Rounds <= 2
    ) {
      const roundNumber = roundSystem.p1Rounds + roundSystem.p2Rounds + 1;
      this.announceText.text = `ROUND ${roundNumber}\nFIGHT!`;
      this.announceText.visible = true;
      this.announceTimer = 1500;
      this.announceText.alpha = 1;
    }

    if (this.announceTimer > 0) {
      this.announceTimer -= CONFIG.FRAME_TIME;
      if (this.announceTimer <= 500) {
        this.announceText.alpha = Math.max(0, this.announceTimer / 500);
      }
      if (this.announceTimer <= 0) {
        this.announceText.visible = false;
      }
    }
  }

  private winnerText(winner: 1 | 2 | null): string {
    if (winner === 1) return 'P1 WINS';
    if (winner === 2) return 'P2 WINS';
    return 'DRAW';
  }

  private drawFrames(): void {
    const padding = 10;
    const top = 10;
    const h = this.healthBarHeight;
    const bevel = 4;

    const p1FramePath = [
      padding + bevel, top,
      padding + this.maxHealthBarWidth, top,
      padding + this.maxHealthBarWidth + bevel, top + h / 2,
      padding + this.maxHealthBarWidth, top + h,
      padding, top + h,
      padding - bevel, top + h / 2,
    ];

    this.p1Frame.clear();
    this.p1Frame.poly(p1FramePath);
    this.p1Frame.stroke({ width: 2, color: THEME.accent });
    this.p1Frame.fill({ color: THEME.surface, alpha: 0.7 });

    const p2X = CONFIG.INTERNAL_WIDTH - padding - this.maxHealthBarWidth;
    const p2FramePath = [
      p2X, top,
      p2X + this.maxHealthBarWidth - bevel, top,
      p2X + this.maxHealthBarWidth + bevel, top + h / 2,
      p2X + this.maxHealthBarWidth - bevel, top + h,
      p2X, top + h,
      p2X - bevel, top + h / 2,
    ];

    this.p2Frame.clear();
    this.p2Frame.poly(p2FramePath);
    this.p2Frame.stroke({ width: 2, color: THEME.accent });
    this.p2Frame.fill({ color: THEME.surface, alpha: 0.7 });
  }

  private drawSegments(): void {
    const padding = 10;
    const top = 10;
    const segments = 10;
    const gap = this.maxHealthBarWidth / segments;

    this.p1Segments.clear();
    this.p2Segments.clear();

    for (let i = 1; i < segments; i += 1) {
      const x = padding + i * gap;
      this.p1Segments.moveTo(x, top + 1);
      this.p1Segments.lineTo(x, top + this.healthBarHeight - 1);
    }
    this.p1Segments.stroke({ width: 1, color: THEME.background, alpha: 0.5 });

    for (let i = 1; i < segments; i += 1) {
      const x = CONFIG.INTERNAL_WIDTH - padding - this.maxHealthBarWidth + i * gap;
      this.p2Segments.moveTo(x, top + 1);
      this.p2Segments.lineTo(x, top + this.healthBarHeight - 1);
    }
    this.p2Segments.stroke({ width: 1, color: THEME.background, alpha: 0.5 });
  }

  private drawPowGauges(player1: Character, player2: Character, top: number): void {
    const padding = 10;
    const powHeight = 4;
    const p1Percent = player1.maxRageGauge > 0 ? player1.rageGauge / player1.maxRageGauge : 0;
    const p2Percent = player2.maxRageGauge > 0 ? player2.rageGauge / player2.maxRageGauge : 0;
    const p1Full = player1.inRageMode || player1.inRageExplosion;
    const p2Full = player2.inRageMode || player2.inRageExplosion;

    this.p1PowFill.clear();
    this.p1PowFill.rect(padding, top, this.maxHealthBarWidth * p1Percent, powHeight);
    this.p1PowFill.fill(p1Full ? THEME.glow : THEME.pow);

    const p2X = CONFIG.INTERNAL_WIDTH - padding - this.maxHealthBarWidth;
    const p2FillWidth = this.maxHealthBarWidth * p2Percent;
    this.p2PowFill.clear();
    this.p2PowFill.rect(p2X + this.maxHealthBarWidth - p2FillWidth, top, p2FillWidth, powHeight);
    this.p2PowFill.fill(p2Full ? THEME.glow : THEME.pow);
  }

  private drawRoundTicks(roundSystem: RoundSystem): void {
    const tickSize = 4;
    const tickGap = 2;

    this.p1RoundTicks.clear();
    for (let i = 0; i < roundSystem.p1Rounds; i += 1) {
      this.p1RoundTicks.rect(i * (tickSize + tickGap), 0, tickSize, tickSize);
    }
    this.p1RoundTicks.fill(THEME.accent);

    this.p2RoundTicks.clear();
    for (let i = 0; i < roundSystem.p2Rounds; i += 1) {
      this.p2RoundTicks.rect(-(i + 1) * (tickSize + tickGap), 0, tickSize, tickSize);
    }
    this.p2RoundTicks.x = CONFIG.INTERNAL_WIDTH - 10;
    this.p2RoundTicks.fill(THEME.accent);
  }
}
