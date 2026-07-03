import { InputBit, InputState, isInputPressed } from '../types/InputTypes';
import type { AttackDefinition } from './CombatTypes';

export const LIGHT_SLASH: AttackDefinition = {
  name: 'Light Slash',
  startup: 4,
  active: 2,
  recovery: 8,
  damage: 8,
  hitbox: { x: 16, y: -48, width: 24, height: 16 },
  hitstun: 12,
};

export const MEDIUM_SLASH: AttackDefinition = {
  name: 'Medium Slash',
  startup: 8,
  active: 3,
  recovery: 14,
  damage: 14,
  hitbox: { x: 16, y: -56, width: 32, height: 20 },
  hitstun: 16,
};

export const HEAVY_SLASH: AttackDefinition = {
  name: 'Heavy Slash',
  startup: 16,
  active: 4,
  recovery: 24,
  damage: 24,
  hitbox: { x: 16, y: -60, width: 40, height: 24 },
  hitstun: 24,
};

export const KICK: AttackDefinition = {
  name: 'Kick',
  startup: 5,
  active: 2,
  recovery: 10,
  damage: 6,
  hitbox: { x: 12, y: -24, width: 20, height: 12 },
  hitstun: 10,
};

export const PHASE_1_ATTACKS: AttackDefinition[] = [
  LIGHT_SLASH,
  MEDIUM_SLASH,
  HEAVY_SLASH,
  KICK,
];

export function getAttackFromInput(input: InputState): AttackDefinition | null {
  if (isInputPressed(input, InputBit.LIGHT_SLASH)) return LIGHT_SLASH;
  if (isInputPressed(input, InputBit.MEDIUM_SLASH)) return MEDIUM_SLASH;
  if (isInputPressed(input, InputBit.HEAVY_SLASH)) return HEAVY_SLASH;
  if (isInputPressed(input, InputBit.KICK)) return KICK;
  return null;
}
