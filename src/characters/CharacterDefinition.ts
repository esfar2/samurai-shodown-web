import type { AttackDefinition, Box } from '../combat/CombatTypes';

export interface CharacterDefinition {
  id: string;
  name: string;
  archetype: string;
  description: string;
  health: number;
  walkSpeed: number;
  jumpVelocity: number;
  hurtbox: Box;
  color: number;
  moves: Record<string, AttackDefinition>;
}
