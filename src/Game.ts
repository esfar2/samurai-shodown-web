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
        resizeTo: this.container,
        backgroundColor: 0x000000,
      });
      this.container.appendChild(this.app.canvas);
      this.loop.start(
        (dt) => this.update(dt),
        (interp) => this.render(interp),
      );
    } catch (error) {
      console.error('Failed to initialize PixiJS application:', error);
    }
  }

  private update(_dt: number): void {
    // TODO: game state update
  }

  private render(_interpolation: number): void {
    // TODO: render
  }
}
