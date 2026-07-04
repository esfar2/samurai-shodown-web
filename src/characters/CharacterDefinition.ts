import type { AttackDefinition, Box } from '../combat/CombatTypes';
import type { CommandDefinition } from '../input/CommandInterpreter';

export interface SpecialMoveDefinition {
  name: string;
  command: CommandDefinition;
  attack: AttackDefinition;
}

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
  unarmedMoves?: Record<string, AttackDefinition>;
  specialMoves?: SpecialMoveDefinition[];
}
