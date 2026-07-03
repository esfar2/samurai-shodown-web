import { Application, Container } from 'pixi.js';

import { CONFIG } from './config';

export class Renderer {
  public app: Application;
  public stage: Container;
  private initialized = false;
  private resizeHandler?: () => void;

  constructor(private readonly container: HTMLElement) {
    this.app = new Application();
    this.stage = new Container();
  }

  async init(): Promise<void> {
    if (this.initialized) {
      return;
    }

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
    this.resizeHandler = () => this.resize();
    window.addEventListener('resize', this.resizeHandler);

    this.initialized = true;
  }

  destroy(): void {
    if (!this.initialized) {
      return;
    }

    if (this.resizeHandler) {
      window.removeEventListener('resize', this.resizeHandler);
      this.resizeHandler = undefined;
    }

    if (this.app.canvas.parentNode === this.container) {
      this.container.removeChild(this.app.canvas);
    }

    this.app.destroy();
    this.initialized = false;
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
