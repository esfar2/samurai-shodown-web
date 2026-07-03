import { Character } from '../characters/Character';
import { CharacterState } from '../types/CharacterTypes';
import type { Box } from './CombatTypes';

function boxesOverlap(a: Box, b: Box): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

export class CollisionSystem {
  check(attacker: Character, defender: Character): void {
    if (
      attacker.currentAttack === null ||
      attacker.activeHitboxes.length === 0 ||
      attacker.attackHasHit
    ) {
      return;
    }

    if (defender.stateMachine.currentState === CharacterState.HIT_STUN) {
      return;
    }

    for (const hitbox of attacker.activeHitboxes) {
      if (boxesOverlap(hitbox, defender.hurtbox)) {
        defender.takeDamage(hitbox.damage);
        defender.enterHitStun(hitbox.hitstun);
        attacker.attackHasHit = true;
        break;
      }
    }
  }
}
