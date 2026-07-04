import { CharacterState, CharacterContext, StateDefinition } from '../types/CharacterTypes';
import { InputBit, InputState, isInputPressed } from '../types/InputTypes';

export const JUMP_RISE_DURATION = 8;
export const JUMP_APEX_DURATION = 4;
export const KNOCKDOWN_DURATION = 30;

function isForward(input: InputState, facing: CharacterContext['facing']): boolean {
  const bit = facing === 'right' ? InputBit.RIGHT : InputBit.LEFT;
  return isInputPressed(input, bit);
}

function isBackward(input: InputState, facing: CharacterContext['facing']): boolean {
  const bit = facing === 'right' ? InputBit.LEFT : InputBit.RIGHT;
  return isInputPressed(input, bit);
}

function isUp(input: InputState): boolean {
  return isInputPressed(input, InputBit.UP);
}

function isDown(input: InputState): boolean {
  return isInputPressed(input, InputBit.DOWN);
}

export const phase1StateDefinitions: StateDefinition[] = [
  {
    name: CharacterState.IDLE,
    onUpdate: (ctx, input) => {
      if (isForward(input, ctx.facing)) return CharacterState.WALK_FORWARD;
      if (isDown(input)) return CharacterState.CROUCH;
      if (isBackward(input, ctx.facing)) return CharacterState.WALK_BACKWARD;
      if (isUp(input)) return CharacterState.JUMP_RISE;
      return null;
    },
  },
  {
    name: CharacterState.WALK_FORWARD,
    onUpdate: (ctx, input) => {
      if (isBackward(input, ctx.facing)) return CharacterState.WALK_BACKWARD;
      if (isForward(input, ctx.facing)) {
        if (isDown(input)) return CharacterState.CROUCH;
        if (isUp(input)) return CharacterState.JUMP_RISE;
        return null;
      }
      return CharacterState.IDLE;
    },
  },
  {
    name: CharacterState.WALK_BACKWARD,
    onUpdate: (ctx, input) => {
      if (isForward(input, ctx.facing)) return CharacterState.WALK_FORWARD;
      if (isBackward(input, ctx.facing)) {
        if (isDown(input)) return CharacterState.CROUCH;
        if (isUp(input)) return CharacterState.JUMP_RISE;
        return CharacterState.BLOCK_STAND;
      }
      return CharacterState.IDLE;
    },
  },
  {
    name: CharacterState.CROUCH,
    onUpdate: (ctx, input) => {
      if (!isDown(input)) return CharacterState.IDLE;
      if (isBackward(input, ctx.facing)) return CharacterState.BLOCK_CROUCH;
      return null;
    },
  },
  {
    name: CharacterState.BLOCK_STAND,
    onUpdate: (ctx, input) => {
      if (isForward(input, ctx.facing)) return CharacterState.WALK_FORWARD;
      if (!isBackward(input, ctx.facing)) return CharacterState.IDLE;
      if (isDown(input)) return CharacterState.BLOCK_CROUCH;
      if (isUp(input)) return CharacterState.JUMP_RISE;
      return null;
    },
  },
  {
    name: CharacterState.BLOCK_CROUCH,
    onUpdate: (ctx, input) => {
      if (!isDown(input)) return CharacterState.IDLE;
      if (!isBackward(input, ctx.facing)) return CharacterState.CROUCH;
      return null;
    },
  },
  {
    name: CharacterState.BLOCK_STUN,
    onUpdate: () => null,
  },
  {
    name: CharacterState.JUMP_RISE,
    onUpdate: (ctx) => {
      if (ctx.stateTime >= JUMP_RISE_DURATION) return CharacterState.JUMP_APEX;
      return null;
    },
  },
  {
    name: CharacterState.JUMP_APEX,
    onUpdate: (ctx) => {
      if (ctx.stateTime >= JUMP_APEX_DURATION) return CharacterState.JUMP_FALL;
      return null;
    },
  },
  {
    name: CharacterState.JUMP_FALL,
    onUpdate: (ctx) => {
      if (ctx.grounded) return CharacterState.IDLE;
      return null;
    },
  },
  {
    name: CharacterState.KNOCKDOWN,
    onUpdate: (ctx) => {
      if (ctx.stateTime >= KNOCKDOWN_DURATION) return CharacterState.IDLE;
      return null;
    },
  },
  {
    name: CharacterState.ATTACK_LIGHT,
    onUpdate: () => null,
  },
  {
    name: CharacterState.ATTACK_MEDIUM,
    onUpdate: () => null,
  },
  {
    name: CharacterState.ATTACK_HEAVY,
    onUpdate: () => null,
  },
  {
    name: CharacterState.ATTACK_KICK,
    onUpdate: () => null,
  },
  {
    name: CharacterState.ATTACK_SPECIAL,
    onUpdate: () => null,
  },
  {
    name: CharacterState.HIT_STUN,
    onUpdate: () => null,
  },
  {
    name: CharacterState.ATTACK_THROW,
    onUpdate: () => null,
  },
  {
    name: CharacterState.RAGE_EXPLOSION,
    onUpdate: () => null,
  },
  {
    name: CharacterState.ISSEN,
    onUpdate: () => null,
  },
  {
    name: CharacterState.WEAPON_CLASH,
    onUpdate: () => null,
  },
  {
    name: CharacterState.PICKUP_WEAPON,
    onUpdate: (ctx) => {
      if (ctx.stateTime >= 30) return CharacterState.IDLE;
      return null;
    },
  },
  {
    name: CharacterState.GUARD_BREAK_STUN,
    onUpdate: () => null,
  },
];
