import { CONFIG } from './config';
import { Character } from './characters/Character';
import { DebugCharacterRenderer } from './characters/DebugCharacterRenderer';
import { CollisionSystem } from './combat/CollisionSystem';
import { RoundSystem } from './combat/RoundSystem';
import { HUD } from './ui/HUD';
import { GameLoop } from './GameLoop';
import { InputManager } from './InputManager';
import { Renderer } from './Renderer';

export class Game {
  private loop: GameLoop;
  private renderer: Renderer;
  private input: InputManager;
  private player1: Character;
  private player2: Character;
  private player1Renderer: DebugCharacterRenderer;
  private player2Renderer: DebugCharacterRenderer;
  private collisionSystem: CollisionSystem;
  private roundSystem: RoundSystem;
  private hud: HUD;

  constructor(container: HTMLElement) {
    this.loop = new GameLoop();
    this.renderer = new Renderer(container);
    this.input = new InputManager();

    this.player1 = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right' });
    this.player2 = new Character({ x: 240, y: CONFIG.GROUND_Y, facing: 'left' });

    this.player1Renderer = new DebugCharacterRenderer(this.renderer.stage, 0xff0000);
    this.player2Renderer = new DebugCharacterRenderer(this.renderer.stage, 0x0000ff);
    this.collisionSystem = new CollisionSystem();
    this.roundSystem = new RoundSystem({
      p1StartX: 80,
      p2StartX: 240,
    });
    this.hud = new HUD(this.renderer.stage);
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

  destroy(): void {
    this.loop.stop();
    this.input.destroy();
    this.renderer.clear();
    this.renderer.destroy();
  }

  private update(dt: number): void {
    const input = this.input.poll();
    this.player1.update(input, dt);
    this.player2.update(input, dt);
    this.collisionSystem.check(this.player1, this.player2, input);
    this.collisionSystem.check(this.player2, this.player1, input);
    this.roundSystem.update(this.player1, this.player2, dt);
    this.hud.update(this.player1, this.player2, this.roundSystem);
  }

  private render(_interpolation: number): void {
    this.player1Renderer.render(this.player1);
    this.player2Renderer.render(this.player2);
  }
}
