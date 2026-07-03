import { Application } from 'pixi.js';

export class Game {
  private app: Application;

  constructor(private readonly container: HTMLElement) {
    this.app = new Application();
  }

  async start(): Promise<void> {
    try {
      await this.app.init({
        resizeTo: this.container,
        backgroundColor: 0x000000,
      });
      this.container.appendChild(this.app.canvas);
    } catch (error) {
      console.error('Failed to initialize PixiJS application:', error);
    }
  }
}
