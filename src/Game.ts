import { GameLoop } from './GameLoop';
import { InputManager } from './InputManager';
import { Renderer } from './Renderer';
import { MenuScene } from './scenes/MenuScene';
import { SceneManager } from './scenes/SceneManager';

export class Game {
  private loop: GameLoop;
  private renderer: Renderer;
  private input: InputManager;
  private sceneManager: SceneManager;

  constructor(container: HTMLElement) {
    this.loop = new GameLoop();
    this.renderer = new Renderer(container);
    this.input = new InputManager();
    this.sceneManager = new SceneManager();
  }

  async start(): Promise<void> {
    try {
      await this.renderer.init();
      const menu = new MenuScene(
        this.renderer.stage,
        this.input,
        this.sceneManager,
      );
      this.sceneManager.changeScene(menu);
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

  destroy(): void {
    this.loop.stop();
    this.sceneManager.destroy();
    this.input.destroy();
    this.renderer.clear();
    this.renderer.destroy();
  }

  private update(dt: number): void {
    this.sceneManager.update(dt);
  }

  private render(_interpolation: number): void {
    this.sceneManager.render();
  }
}
