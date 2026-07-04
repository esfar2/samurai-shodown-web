import type { InputState } from './InputTypes';

export enum CharacterState {
  IDLE = 'IDLE',
  WALK_FORWARD = 'WALK_FORWARD',
  WALK_BACKWARD = 'WALK_BACKWARD',
  CROUCH = 'CROUCH',
  JUMP_RISE = 'JUMP_RISE',
  JUMP_APEX = 'JUMP_APEX',
  JUMP_FALL = 'JUMP_FALL',
  KNOCKDOWN = 'KNOCKDOWN',
  ATTACK_LIGHT = 'ATTACK_LIGHT',
  ATTACK_MEDIUM = 'ATTACK_MEDIUM',
  ATTACK_HEAVY = 'ATTACK_HEAVY',
  ATTACK_KICK = 'ATTACK_KICK',
  ATTACK_SPECIAL = 'ATTACK_SPECIAL',
  ATTACK_THROW = 'ATTACK_THROW',
  HIT_STUN = 'HIT_STUN',
  BLOCK_STAND = 'BLOCK_STAND',
  BLOCK_CROUCH = 'BLOCK_CROUCH',
  BLOCK_STUN = 'BLOCK_STUN',
  RAGE_EXPLOSION = 'RAGE_EXPLOSION',
  ISSEN = 'ISSEN',
  WEAPON_CLASH = 'WEAPON_CLASH',
  PICKUP_WEAPON = 'PICKUP_WEAPON',
  GUARD_BREAK_STUN = 'GUARD_BREAK_STUN',
}

export interface CharacterContext {
  facing: 'left' | 'right';
  grounded: boolean;
  stateTime: number;
}

export interface StateDefinition {
  name: CharacterState;
  canEnter?: (ctx: CharacterContext, input: InputState) => boolean;
  onEnter?: (ctx: CharacterContext, input: InputState) => void;
  onUpdate?: (ctx: CharacterContext, input: InputState) => CharacterState | null;
  onExit?: (ctx: CharacterContext, input: InputState) => void;
}
