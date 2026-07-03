import { GameLoop } from './GameLoop';
import { Renderer } from './Renderer';

export class Game {
  private loop: GameLoop;
  private renderer: Renderer;

  constructor(container: HTMLElement) {
    this.loop = new GameLoop();
    this.renderer = new Renderer(container);
  }

  async start(): Promise<void> {
    try {
      await this.renderer.init();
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
