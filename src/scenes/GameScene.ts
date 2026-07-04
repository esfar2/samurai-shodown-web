import { Container } from 'pixi.js';

import { CONFIG } from '../config';
import { InputManager, PLAYER2_KEYBOARD_BINDINGS } from '../InputManager';
import { Character } from '../characters/Character';
import { DebugCharacterRenderer } from '../characters/DebugCharacterRenderer';
import { CollisionSystem } from '../combat/CollisionSystem';
import { RoundSystem } from '../combat/RoundSystem';
import { WeaponClashSystem } from '../combat/WeaponClashSystem';
import { SimpleAI } from '../ai/SimpleAI';
import { HUD } from '../ui/HUD';
import { HitEffects } from '../vfx/HitEffects';
import { ScreenShake } from '../vfx/ScreenShake';
import { StageBackground } from '../stages/StageBackground';
import { InputBit, InputState, isInputPressed } from '../types/InputTypes';
import { AudioEngine } from '../audio/AudioEngine';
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
  private readonly weaponClashSystem: WeaponClashSystem;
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
  private audio: AudioEngine;
  private p2InputManager: InputManager | undefined;
  private wasAttackingP1 = false;
  private wasAttackingP2 = false;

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



    this.roundSystem = new RoundSystem({
      p1StartX: 80,
      p2StartX: 240,
    });
    this.weaponClashSystem = new WeaponClashSystem();
    this.hud = new HUD(this.container);
    this.audio = new AudioEngine();

    this.collisionSystem = new CollisionSystem({
      onHit: (attacker, defender) => {
        this.hitEffects.hit(attacker, defender);
        if (attacker.currentAttack !== null && attacker.currentAttack.damage >= 10) {
          this.screenShake.shake(3, 0.8);
          this.audio.playHeavyHit();
        } else {
          this.audio.playLightHit();
        }
      },
      onBlock: (defender) => {
        this.hitEffects.block(defender, defender.facing === 'right' ? 'left' : 'right');
        this.screenShake.shake(1.5, 0.85);
        this.audio.playBlock();
      },
      onJustDefense: (defender, attacker) => {
        this.hitEffects.justDefense(defender, attacker.facing);
        this.screenShake.shake(2, 0.9);
        this.audio.playJustDefense();
      },
      onGuardBreak: (defender) => {
        this.hitEffects.guardBreak(defender, defender.facing === 'right' ? 'left' : 'right');
        this.screenShake.shake(4, 0.8);
        this.audio.playGuardBreak();
      },
    });

    if (this.mode === 'vs') {
      this.p2InputManager = new InputManager(PLAYER2_KEYBOARD_BINDINGS, 1);
    }
  }

  update(dt: number): void {
    const p1Input = this.input.poll();

    if (this.justPressed(p1Input, InputBit.BACK)) {
      this.returnToMenu();
      return;
    }

    // Debug toggle on the backtick key.
    if (this.justPressed(p1Input, InputBit.DEBUG)) {
      this.player1Renderer.showDebug = !this.player1Renderer.showDebug;
      this.player2Renderer.showDebug = !this.player2Renderer.showDebug;
    }

    let p2Input: InputState;
    if (this.mode === 'arcade') {
      p2Input = this.ai.update(this.player1, this.player2, dt);
    } else if (this.mode === 'practice') {
      p2Input = 0;
    } else if (this.mode === 'vs' && this.p2InputManager !== undefined) {
      p2Input = this.p2InputManager.poll();
    } else {
      p2Input = p1Input;
    }

    const roundWasFighting = this.roundSystem.state === 'fighting';

    if (this.roundSystem.state === 'fighting') {
      this.weaponClashSystem.update(p1Input, p2Input, dt);

      if (!this.weaponClashSystem.active) {
        this.weaponClashSystem.check(this.player1, this.player2);
      }

      if (this.weaponClashSystem.active) {
        // Weapon clash freezes both fighters and the round timer.
      } else {
        this.player1.update(p1Input, dt);
        this.player2.update(p2Input, dt);
        this.playAttackSwing(this.player1, 'p1');
        this.playAttackSwing(this.player2, 'p2');
        this.collisionSystem.checkBoth(this.player1, this.player2, p1Input, p2Input);
        this.emitMovementEffects();
      }
    }

    if (this.mode !== 'practice') {
      const previousRoundState = this.roundSystem.state;

      if (this.koFreezeTimer > 0 || this.weaponClashSystem.active) {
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
    this.p2InputManager?.destroy();
    this.screenShake.unbind();
    this.hitEffects.destroy();
    this.container.removeFromParent();
    this.container.destroy({ children: true });
  }

  private playAttackSwing(character: Character, key: 'p1' | 'p2'): void {
    const wasAttacking = key === 'p1' ? this.wasAttackingP1 : this.wasAttackingP2;
    const isAttacking = character.currentAttack !== null;
    if (!wasAttacking && isAttacking) {
      this.audio.playSwing();
    }
    if (key === 'p1') {
      this.wasAttackingP1 = isAttacking;
    } else {
      this.wasAttackingP2 = isAttacking;
    }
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
