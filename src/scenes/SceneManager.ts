import type { Scene } from './Scene';

export class SceneManager {
  currentScene: Scene | null = null;

  changeScene(scene: Scene): void {
    this.currentScene?.destroy();
    this.currentScene = scene;
  }

  update(dt: number): void {
    this.currentScene?.update(dt);
  }

  render(): void {
    this.currentScene?.render();
  }

  destroy(): void {
    this.currentScene?.destroy();
    this.currentScene = null;
  }
}
