import { CONFIG } from '../config';
import { Character } from '../characters/Character';
import { CharacterState } from '../types/CharacterTypes';
import { InputBit, InputState, isInputPressed } from '../types/InputTypes';

const CLASH_DURATION = 180;
const CLASH_COOLDOWN = 300;
const ACTION_BITS = [
  InputBit.LIGHT_SLASH,
  InputBit.MEDIUM_SLASH,
  InputBit.HEAVY_SLASH,
  InputBit.KICK,
];

function boxesOverlap(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number },
): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

export class WeaponClashSystem {
  active = false;
  timer = 0;
  cooldown = 0;
  p1Score = 0;
  p2Score = 0;
  private p1: Character | null = null;
  private p2: Character | null = null;
  private prevP1Input = 0;
  private prevP2Input = 0;

  check(player1: Character, player2: Character): void {
    if (this.active || this.cooldown > 0) return;

    let overlap = false;
    for (const p1Box of player1.activeHitboxes) {
      for (const p2Box of player2.activeHitboxes) {
        if (boxesOverlap(p1Box, p2Box)) {
          overlap = true;
          break;
        }
      }
      if (overlap) break;
    }

    if (!overlap) return;

    this.active = true;
    this.timer = CLASH_DURATION;
    this.p1Score = 0;
    this.p2Score = 0;
    this.p1 = player1;
    this.p2 = player2;
    this.prevP1Input = 0;
    this.prevP2Input = 0;

    player1.clearAttack();
    player2.clearAttack();
    player1.stateMachine.changeState(CharacterState.WEAPON_CLASH, player1.context, 0);
    player2.stateMachine.changeState(CharacterState.WEAPON_CLASH, player2.context, 0);
  }

  update(p1Input: InputState, p2Input: InputState, dt: number): void {
    if (!this.active) {
      this.cooldown = Math.max(0, this.cooldown - dt / CONFIG.FRAME_TIME);
      return;
    }

    this.p1Score += this.countPresses(p1Input, this.prevP1Input);
    this.p2Score += this.countPresses(p2Input, this.prevP2Input);
    this.prevP1Input = p1Input;
    this.prevP2Input = p2Input;

    this.timer -= dt / CONFIG.FRAME_TIME;
    if (this.timer <= 0) {
      this.resolve();
    }
  }

  private resolve(): void {
    const p1 = this.p1!;
    const p2 = this.p2!;

    if (this.p1Score > this.p2Score) {
      p2.disarm();
    } else if (this.p2Score > this.p1Score) {
      p1.disarm();
    } else {
      p1.disarm();
      p2.disarm();
    }

    this.active = false;
    this.cooldown = CLASH_COOLDOWN;
    this.timer = 0;
    p1.stateMachine.changeState(CharacterState.IDLE, p1.context, 0);
    p2.stateMachine.changeState(CharacterState.IDLE, p2.context, 0);
    this.p1 = null;
    this.p2 = null;
  }

  private countPresses(current: InputState, previous: InputState): number {
    let presses = 0;
    for (const bit of ACTION_BITS) {
      if (isInputPressed(current, bit) && !isInputPressed(previous, bit)) {
        presses += 1;
      }
    }
    return presses;
  }
}
