import { Container, Graphics } from 'pixi.js';

import { CONFIG } from '../config';
import { THEME } from '../ui/Theme';

export class StageBackground {
  readonly container: Container;
  private readonly sky: Graphics;
  private readonly silhouette: Graphics;
  private readonly vignette: Graphics;

  constructor(parent: Container) {
    this.container = new Container();
    parent.addChild(this.container);

    this.sky = new Graphics();
    this.drawSky();
    this.container.addChild(this.sky);

    this.silhouette = new Graphics();
    this.drawSilhouette();
    this.container.addChild(this.silhouette);

    this.vignette = new Graphics();
    this.drawVignette();
    this.container.addChild(this.vignette);
  }

  private drawSky(): void {
    const { INTERNAL_WIDTH: w, INTERNAL_HEIGHT: h } = CONFIG;

    this.sky.clear();
    this.sky.rect(0, 0, w, h);
    this.sky.fill({
      color: THEME.background,
    });

    // Subtle radial-like gradient from deep red/brown at the bottom to black.
    for (let i = 0; i < h; i += 1) {
      const ratio = i / h;
      const r = Math.floor(10 + ratio * 60);
      const g = Math.floor(10 + ratio * 10);
      const b = Math.floor(10 + ratio * 5);
      const alpha = 0.004;
      this.sky.rect(0, i, w, 1);
      this.sky.fill({ color: (r << 16) | (g << 8) | b, alpha });
    }
  }

  private drawSilhouette(): void {
    const { INTERNAL_WIDTH: w, GROUND_Y } = CONFIG;
    const horizon = GROUND_Y - 10;

    this.silhouette.clear();
    this.silhouette.moveTo(0, horizon);

    // Distant hills
    this.silhouette.lineTo(w * 0.2, horizon - 8);
    this.silhouette.lineTo(w * 0.4, horizon);
    this.silhouette.lineTo(w * 0.6, horizon - 12);
    this.silhouette.lineTo(w * 0.8, horizon - 4);
    this.silhouette.lineTo(w, horizon);
    this.silhouette.lineTo(w, GROUND_Y);
    this.silhouette.lineTo(0, GROUND_Y);
    this.silhouette.closePath();
    this.silhouette.fill(0x050505);

    // Arena gate / torii silhouette
    const gateX = w / 2;
    const gateTop = horizon - 32;
    const gateWidth = 80;
    const pillarWidth = 6;

    // Top lintel
    this.silhouette.rect(gateX - gateWidth / 2 - 4, gateTop, gateWidth + 8, 6);
    this.silhouette.fill(0x030303);

    // Pillars
    this.silhouette.rect(gateX - gateWidth / 2, gateTop, pillarWidth, horizon - gateTop);
    this.silhouette.rect(gateX + gateWidth / 2 - pillarWidth, gateTop, pillarWidth, horizon - gateTop);
    this.silhouette.fill(0x030303);
  }

  private drawVignette(): void {
    const { INTERNAL_WIDTH: w, INTERNAL_HEIGHT: h } = CONFIG;

    this.vignette.clear();

    // Dark radial vignette around the edges.
    const steps = 16;
    for (let i = 0; i < steps; i += 1) {
      const ratio = i / steps;
      const alpha = 0.04 * (1 - ratio);
      const inset = ratio * Math.min(w, h) * 0.35;
      this.vignette.rect(inset, inset, w - inset * 2, h - inset * 2);
      this.vignette.fill({ color: 0x000000, alpha });
    }

    // Soft spotlight center
    const centerX = w / 2;
    const centerY = h * 0.35;
    for (let i = steps; i > 0; i -= 1) {
      const ratio = i / steps;
      const alpha = 0.015 * ratio;
      const radius = ratio * w * 0.4;
      this.vignette.ellipse(centerX, centerY, radius, radius * 0.6);
      this.vignette.fill({ color: THEME.glow, alpha });
    }
  }
}
