import { Container } from 'pixi.js';

import { CONFIG } from '../config';
import type { InputManager } from '../InputManager';
import { Character } from '../characters/Character';
import { DebugCharacterRenderer } from '../characters/DebugCharacterRenderer';
import { CollisionSystem } from '../combat/CollisionSystem';
import { RoundSystem } from '../combat/RoundSystem';
import { SimpleAI } from '../ai/SimpleAI';
import { HUD } from '../ui/HUD';
import { HitEffects } from '../vfx/HitEffects';
import { ScreenShake } from '../vfx/ScreenShake';
import { StageBackground } from '../stages/StageBackground';
import { InputBit, InputState, isInputPressed } from '../types/InputTypes';
import type { SceneManager } from './SceneManager';
import type { Scene } from './Scene';
import type { CharacterDefinition } from '../characters/CharacterDefinition';
import { CharacterState } from '../types/CharacterTypes';

export type GameMode = 'arcade' | 'vs' | 'practice';

export class GameScene implements Scene {
  private readonly container: Container;
  private readonly world: Container;
  private readonly player1: Character;
  private readonly player2: Character;
  private readonly player1Renderer: DebugCharacterRenderer;
  private readonly player2Renderer: DebugCharacterRenderer;
  private readonly collisionSystem: CollisionSystem;
  private readonly roundSystem: RoundSystem;
  private readonly hud: HUD;
  private readonly ai: SimpleAI;
  private readonly mode: GameMode;
  private readonly createMenuScene: () => Scene;
  private readonly hitEffects: HitEffects;
  private readonly screenShake: ScreenShake;
  private prevInput = 0;
  private wasGroundedP1 = true;
  private wasGroundedP2 = true;
  private walkDustTimerP1 = 0;
  private walkDustTimerP2 = 0;
  private koFreezeTimer = 0;

  constructor(
    stage: Container,
    private readonly input: InputManager,
    private readonly sceneManager: SceneManager,
    mode: GameMode,
    createMenuScene: () => Scene,
    p1Definition: CharacterDefinition,
    p2Definition: CharacterDefinition,
    ai?: SimpleAI,
  ) {
    this.mode = mode;
    this.createMenuScene = createMenuScene;
    this.ai = ai ?? new SimpleAI();

    this.container = new Container();
    stage.addChild(this.container);

    this.world = new Container();
    this.container.addChild(this.world);

    new StageBackground(this.world);

    this.player1 = new Character({
      x: 80,
      y: CONFIG.GROUND_Y,
      facing: 'right',
      definition: p1Definition,
    });
    this.player2 = new Character({
      x: 240,
      y: CONFIG.GROUND_Y,
      facing: 'left',
      definition: p2Definition,
    });

    this.player1Renderer = new DebugCharacterRenderer(this.world, false);
    this.player2Renderer = new DebugCharacterRenderer(this.world, false);

    this.hitEffects = new HitEffects(this.world);
    this.screenShake = new ScreenShake();
    this.screenShake.bind(this.world);

    this.collisionSystem = new CollisionSystem({
      onHit: (attacker, defender) => {
        this.hitEffects.hit(attacker, defender);
        if (attacker.currentAttack !== null && attacker.currentAttack.damage >= 10) {
          this.screenShake.shake(3, 0.8);
        }
      },
      onBlock: (defender) => {
        this.hitEffects.block(defender, defender.facing === 'right' ? 'left' : 'right');
        this.screenShake.shake(1.5, 0.85);
      },
    });

    this.roundSystem = new RoundSystem({
      p1StartX: 80,
      p2StartX: 240,
    });
    this.hud = new HUD(this.container);
  }

  update(dt: number): void {
    const p1Input = this.input.poll();

    if (this.justPressed(p1Input, InputBit.BACK)) {
      this.returnToMenu();
      return;
    }

    if (this.justPressed(p1Input, InputBit.DOWN)) {
      // Reserved for crouch; debug toggle uses a different key.
    }

    // Debug toggle on 'D' key (HEAVY_SLASH binding)
    if (this.justPressed(p1Input, InputBit.HEAVY_SLASH)) {
      this.player1Renderer.showDebug = !this.player1Renderer.showDebug;
      this.player2Renderer.showDebug = !this.player2Renderer.showDebug;
    }

    let p2Input: InputState = p1Input;
    if (this.mode === 'arcade') {
      p2Input = this.ai.update(this.player1, this.player2, dt);
    } else if (this.mode === 'practice') {
      p2Input = 0;
    }

    const roundWasFighting = this.roundSystem.state === 'fighting';

    if (this.roundSystem.state === 'fighting') {
      this.player1.update(p1Input, dt);
      this.player2.update(p2Input, dt);
      this.collisionSystem.checkBoth(this.player1, this.player2, p1Input, p2Input);
      this.emitMovementEffects();
    }

    if (this.mode !== 'practice') {
      const previousRoundState = this.roundSystem.state;

      if (this.koFreezeTimer > 0) {
        this.koFreezeTimer -= dt;
        if (this.koFreezeTimer <= 0) {
          this.roundSystem.update(this.player1, this.player2, -this.koFreezeTimer);
        }
      } else {
        this.roundSystem.update(this.player1, this.player2, dt);
      }

      if (
        previousRoundState !== 'fighting' &&
        this.roundSystem.state === 'fighting' &&
        (this.roundSystem.p1Rounds >= 2 || this.roundSystem.p2Rounds >= 2)
      ) {
        this.returnToMenu();
        return;
      }

      if (roundWasFighting && this.roundSystem.state === 'ko') {
        this.koFreezeTimer = 8 * CONFIG.FRAME_TIME;
        this.screenShake.shake(8, 0.75);
      }
    }

    this.hitEffects.update(dt);
    this.screenShake.update(dt);

    this.hud.update(
      this.player1,
      this.player2,
      this.roundSystem,
      this.koFreezeTimer <= 0,
    );

    this.prevInput = p1Input;
  }

  render(): void {
    this.player1Renderer.render(this.player1);
    this.player2Renderer.render(this.player2);
  }

  destroy(): void {
    this.screenShake.unbind();
    this.hitEffects.destroy();
    this.container.removeFromParent();
    this.container.destroy({ children: true });
  }

  private returnToMenu(): void {
    this.sceneManager.changeScene(this.createMenuScene());
  }

  private justPressed(state: InputState, bit: InputBit): boolean {
    return isInputPressed(state, bit) && !isInputPressed(this.prevInput, bit);
  }

  private emitMovementEffects(): void {
    this.emitLandingAndWalking(this.player1, 'p1');
    this.emitLandingAndWalking(this.player2, 'p2');
  }

  private emitLandingAndWalking(character: Character, key: 'p1' | 'p2'): void {
    const wasGrounded = key === 'p1' ? this.wasGroundedP1 : this.wasGroundedP2;
    const isGrounded = character.context.grounded;

    if (!wasGrounded && isGrounded) {
      this.hitEffects.land(character);
    }

    if (isGrounded && this.isWalking(character)) {
      const timer = key === 'p1' ? this.walkDustTimerP1 : this.walkDustTimerP2;
      if (timer <= 0) {
        this.hitEffects.walkDust(character);
        if (key === 'p1') {
          this.walkDustTimerP1 = 10;
        } else {
          this.walkDustTimerP2 = 10;
        }
      } else {
        if (key === 'p1') {
          this.walkDustTimerP1 -= 1;
        } else {
          this.walkDustTimerP2 -= 1;
        }
      }
    }

    if (key === 'p1') {
      this.wasGroundedP1 = isGrounded;
    } else {
      this.wasGroundedP2 = isGrounded;
    }
  }

  private isWalking(character: Character): boolean {
    const state = character.stateMachine.currentState;
    return state === CharacterState.WALK_FORWARD || state === CharacterState.WALK_BACKWARD;
  }
}
