import { Application, Container } from 'pixi.js';

import { CONFIG } from './config';

export class Renderer {
  public app: Application;
  public stage: Container;

  constructor(private readonly container: HTMLElement) {
    this.app = new Application();
    this.stage = new Container();
  }

  async init(): Promise<void> {
    await this.app.init({
      width: CONFIG.INTERNAL_WIDTH,
      height: CONFIG.INTERNAL_HEIGHT,
      background: '#000000',
      resolution: window.devicePixelRatio || 1,
      autoDensity: true,
    });

    (this.app.canvas as HTMLCanvasElement).style.imageRendering = 'pixelated';
    this.container.appendChild(this.app.canvas as HTMLCanvasElement);
    this.app.stage.addChild(this.stage);

    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  private resize(): void {
    const { INTERNAL_WIDTH, INTERNAL_HEIGHT } = CONFIG;
    const scale = Math.min(
      this.container.clientWidth / INTERNAL_WIDTH,
      this.container.clientHeight / INTERNAL_HEIGHT,
    );

    (this.app.canvas as HTMLCanvasElement).style.width = `${INTERNAL_WIDTH * scale}px`;
    (this.app.canvas as HTMLCanvasElement).style.height = `${INTERNAL_HEIGHT * scale}px`;
  }

  clear(): void {
    this.stage.removeChildren();
  }
}
