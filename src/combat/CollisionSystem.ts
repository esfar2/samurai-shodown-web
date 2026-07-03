import { CONFIG } from '../config';
import { Character } from '../characters/Character';
import { CharacterState } from '../types/CharacterTypes';
import type { AttackDefinition, Box, Hitbox } from './CombatTypes';
import type { InputState } from '../types/InputTypes';

function boxesOverlap(a: Box, b: Box): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function isHittableState(state: CharacterState): boolean {
  return (
    state !== CharacterState.HIT_STUN &&
    state !== CharacterState.KNOCKDOWN &&
    state !== CharacterState.BLOCK_STUN
  );
}

interface AttackSnapshot {
  currentAttack: AttackDefinition | null;
  activeHitboxes: Hitbox[];
  attackHasHit: boolean;
}

function snapshotAttack(character: Character): AttackSnapshot {
  return {
    currentAttack: character.currentAttack,
    activeHitboxes: character.activeHitboxes.slice(),
    attackHasHit: character.attackHasHit,
  };
}

export interface CollisionCallbacks {
  onHit?: (attacker: Character, defender: Character, point: { x: number; y: number }) => void;
  onBlock?: (defender: Character, point: { x: number; y: number }) => void;
}

export class CollisionSystem {
  constructor(private readonly callbacks: CollisionCallbacks = {}) {}

  checkBoth(
    player1: Character,
    player2: Character,
    p1Input: InputState = 0,
    p2Input: InputState = p1Input,
  ): void {
    const p1Snapshot = snapshotAttack(player1);
    const p2Snapshot = snapshotAttack(player2);

    const p1Hit = this.checkWithSnapshot(player1, p1Snapshot, player2, p2Input);
    const p2Hit = this.checkWithSnapshot(player2, p2Snapshot, player1, p1Input);

    if (p1Hit) {
      player1.attackHasHit = true;
    }
    if (p2Hit) {
      player2.attackHasHit = true;
    }
  }

  check(
    attacker: Character,
    defender: Character,
    input: InputState = 0,
  ): void {
    const snapshot = snapshotAttack(attacker);
    if (this.checkWithSnapshot(attacker, snapshot, defender, input)) {
      attacker.attackHasHit = true;
    }
  }

  private checkWithSnapshot(
    attacker: Character,
    snapshot: AttackSnapshot,
    defender: Character,
    input: InputState,
  ): boolean {
    if (
      snapshot.currentAttack === null ||
      snapshot.activeHitboxes.length === 0 ||
      snapshot.attackHasHit
    ) {
      return false;
    }

    if (!isHittableState(defender.stateMachine.currentState)) {
      return false;
    }

    const attack = snapshot.currentAttack;
    const defenderDirection: 1 | -1 = attacker.facing === 'right' ? 1 : -1;
    const attackerDirection: 1 | -1 = defenderDirection === 1 ? -1 : 1;

    for (const hitbox of snapshot.activeHitboxes) {
      if (!boxesOverlap(hitbox, defender.hurtbox)) {
        continue;
      }

      const impactPoint = this.impactPoint(hitbox, defender.hurtbox);

      if (defender.isBlockingHigh(input) && attack.blockableHigh) {
        this.applyBlock(defender, attack, defenderDirection, impactPoint);
      } else if (defender.isBlockingLow(input) && attack.blockableLow) {
        this.applyBlock(defender, attack, defenderDirection, impactPoint);
      } else {
        this.applyHit(attacker, defender, attack, defenderDirection, attackerDirection, impactPoint);
      }

      return true;
    }

    return false;
  }

  private applyBlock(
    defender: Character,
    attack: AttackDefinition,
    defenderDirection: 1 | -1,
    point: { x: number; y: number },
  ): void {
    const ratio = attack.chipDamageRatio ?? CONFIG.CHIP_DAMAGE_RATIO;
    const chipDamage = Math.max(1, Math.floor(attack.damage * ratio));
    defender.takeDamage(chipDamage);
    defender.enterBlockStun(attack.blockstun ?? attack.hitstun);
    defender.applyPushback(CONFIG.BLOCK_PUSHBACK, defenderDirection);
    this.callbacks.onBlock?.(defender, point);
  }

  private applyHit(
    attacker: Character,
    defender: Character,
    attack: AttackDefinition,
    defenderDirection: 1 | -1,
    attackerDirection: 1 | -1,
    point: { x: number; y: number },
  ): void {
    defender.takeDamage(attack.damage);

    if (attack.knockdown) {
      defender.enterKnockdown();
    } else {
      defender.enterHitStun(attack.hitstun);
    }

    defender.applyPushback(CONFIG.HIT_PUSHBACK, defenderDirection);
    attacker.applyPushback(CONFIG.HIT_PUSHBACK, attackerDirection);
    this.callbacks.onHit?.(attacker, defender, point);
  }

  private impactPoint(hitbox: Box, hurtbox: Box): { x: number; y: number } {
    const left = Math.max(hitbox.x, hurtbox.x);
    const right = Math.min(hitbox.x + hitbox.width, hurtbox.x + hurtbox.width);
    const top = Math.max(hitbox.y, hurtbox.y);
    const bottom = Math.min(hitbox.y + hitbox.height, hurtbox.y + hurtbox.height);
    return { x: (left + right) / 2, y: (top + bottom) / 2 };
  }
}
