import { CONFIG } from '../config';
import { Character } from '../characters/Character';
import { CharacterState } from '../types/CharacterTypes';
import type { Box } from './CombatTypes';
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

export class CollisionSystem {
  check(attacker: Character, defender: Character, input: InputState = 0): void {
    if (
      attacker.currentAttack === null ||
      attacker.activeHitboxes.length === 0 ||
      attacker.attackHasHit
    ) {
      return;
    }

    if (!isHittableState(defender.stateMachine.currentState)) {
      return;
    }

    const attack = attacker.currentAttack;
    const defenderDirection: 1 | -1 = attacker.facing === 'right' ? 1 : -1;
    const attackerDirection: 1 | -1 = defenderDirection === 1 ? -1 : 1;

    for (const hitbox of attacker.activeHitboxes) {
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

      attacker.attackHasHit = true;
      break;
    }
  }

  private applyBlock(
    defender: Character,
    attack: import('./CombatTypes').AttackDefinition,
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
    attack: import('./CombatTypes').AttackDefinition,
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
