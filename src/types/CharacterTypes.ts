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
