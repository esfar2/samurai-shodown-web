import { CONFIG } from '../config';
import { Character } from '../characters/Character';
import { CharacterState } from '../types/CharacterTypes';

export type RoundState = 'fighting' | 'ko' | 'timeover';

export class RoundSystem {
  state: RoundState;
  timer: number;
  winner: 1 | 2 | null;
  p1Rounds: number;
  p2Rounds: number;
  private resetDelayElapsed: number;
  private readonly p1StartX: number;
  private readonly p2StartX: number;

  constructor(options: { p1StartX?: number; p2StartX?: number } = {}) {
    this.p1StartX = options.p1StartX ?? 80;
    this.p2StartX = options.p2StartX ?? 240;
    this.state = 'fighting';
    this.timer = CONFIG.ROUND_TIME * CONFIG.FPS;
    this.winner = null;
    this.p1Rounds = 0;
    this.p2Rounds = 0;
    this.resetDelayElapsed = 0;
  }

  update(player1: Character, player2: Character, dt: number): void {
    if (this.state === 'fighting') {
      this.timer -= dt / CONFIG.FRAME_TIME;

      if (player1.health <= 0) {
        this.endRoundByKo(2);
      } else if (player2.health <= 0) {
        this.endRoundByKo(1);
      } else if (this.timer <= 0) {
        if (player1.health > player2.health) {
          this.endRoundByTimeover(1);
        } else if (player2.health > player1.health) {
          this.endRoundByTimeover(2);
        } else {
          this.endRoundByTimeover(null);
        }
      }
    }

    if (this.state === 'ko' || this.state === 'timeover') {
      this.resetDelayElapsed += dt;
      if (this.resetDelayElapsed >= CONFIG.ROUND_RESET_DELAY) {
        this.reset(player1, player2);
      }
    }
  }

  reset(player1?: Character, player2?: Character): void {
    this.state = 'fighting';
    this.timer = CONFIG.ROUND_TIME * CONFIG.FPS;
    this.winner = null;
    this.resetDelayElapsed = 0;

    if (player1 !== undefined) {
      this.resetCharacter(player1, this.p1StartX);
    }

    if (player2 !== undefined) {
      this.resetCharacter(player2, this.p2StartX);
    }
  }

  private endRoundByKo(winner: 1 | 2): void {
    this.state = 'ko';
    this.winner = winner;
    if (winner === 1) {
      this.p1Rounds += 1;
    } else {
      this.p2Rounds += 1;
    }
  }

  private endRoundByTimeover(winner: 1 | 2 | null): void {
    this.state = 'timeover';
    this.winner = winner;
    if (winner === 1) {
      this.p1Rounds += 1;
    } else if (winner === 2) {
      this.p2Rounds += 1;
    }
  }

  private resetCharacter(character: Character, startX: number): void {
    character.health = CONFIG.DEFAULT_HEALTH;
    character.position.x = startX;
    character.position.y = CONFIG.GROUND_Y;
    character.velocity.x = 0;
    character.velocity.y = 0;
    character.currentAttack = null;
    character.activeHitboxes = [];
    character.attackTimer = 0;
    character.attackHasHit = false;
    character.hitstunTimer = 0;
    character.blockstunTimer = 0;
    character.stateMachine.changeState(CharacterState.IDLE, character.context, 0);
  }
}
