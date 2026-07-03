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

export class CollisionSystem {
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

      if (defender.isBlockingHigh(input) && attack.blockableHigh) {
        this.applyBlock(defender, attack, defenderDirection);
      } else if (defender.isBlockingLow(input) && attack.blockableLow) {
        this.applyBlock(defender, attack, defenderDirection);
      } else {
        this.applyHit(attacker, defender, attack, defenderDirection, attackerDirection);
      }

      return true;
    }

    return false;
  }

  private applyBlock(
    defender: Character,
    attack: AttackDefinition,
    defenderDirection: 1 | -1,
  ): void {
    const ratio = attack.chipDamageRatio ?? CONFIG.CHIP_DAMAGE_RATIO;
    const chipDamage = Math.max(1, Math.floor(attack.damage * ratio));
    defender.takeDamage(chipDamage);
    defender.enterBlockStun(attack.blockstun ?? attack.hitstun);
    defender.applyPushback(CONFIG.BLOCK_PUSHBACK, defenderDirection);
  }

  private applyHit(
    attacker: Character,
    defender: Character,
    attack: AttackDefinition,
    defenderDirection: 1 | -1,
    attackerDirection: 1 | -1,
  ): void {
    defender.takeDamage(attack.damage);

    if (attack.knockdown) {
      defender.enterKnockdown();
    } else {
      defender.enterHitStun(attack.hitstun);
    }

    defender.applyPushback(CONFIG.HIT_PUSHBACK, defenderDirection);
    attacker.applyPushback(CONFIG.HIT_PUSHBACK, attackerDirection);
  }
}
