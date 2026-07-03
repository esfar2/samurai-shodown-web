import { Application } from 'pixi.js';
import { GameLoop } from './GameLoop';

export class Game {
  private app: Application;
  private loop: GameLoop;

  constructor(private readonly container: HTMLElement) {
    this.app = new Application();
    this.loop = new GameLoop();
  }

  async start(): Promise<void> {
    try {
      await this.app.init({
        width: 320,
        height: 224,
        backgroundColor: 0x000000,
      });
      this.container.appendChild(this.app.canvas);
      this.app.canvas.style.imageRendering = 'pixelated';
      this.loop.start(
        (dt) => this.update(dt),
        (interp) => this.render(interp),
      );
    } catch (error) {
      console.error('Failed to initialize PixiJS application:', error);
    }
  }

  stop(): void {
    this.loop.stop();
  }

  private update(_dt: number): void {
    // TODO: game state update
  }

  private render(_interpolation: number): void {
    // TODO: render
  }
}
