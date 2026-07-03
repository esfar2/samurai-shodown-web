import { InputBit, InputState, isInputPressed } from '../types/InputTypes';
import { CharacterState } from '../types/CharacterTypes';
import type { AttackDefinition } from './CombatTypes';

type AttackInput = Omit<AttackDefinition, 'blockableHigh' | 'blockableLow'> &
  Partial<
    Pick<
      AttackDefinition,
      'blockableHigh' | 'blockableLow' | 'chipDamageRatio' | 'knockdown' | 'blockstun'
    >
  >;

function createAttack(data: AttackInput): AttackDefinition {
  return {
    blockableHigh: true,
    blockableLow: false,
    ...data,
  };
}

export const LIGHT_SLASH: AttackDefinition = createAttack({
  name: 'Light Slash',
  startup: 4,
  active: 2,
  recovery: 8,
  damage: 8,
  hitbox: { x: 16, y: -48, width: 24, height: 16 },
  hitstun: 12,
});

export const MEDIUM_SLASH: AttackDefinition = createAttack({
  name: 'Medium Slash',
  startup: 8,
  active: 3,
  recovery: 14,
  damage: 14,
  hitbox: { x: 16, y: -56, width: 32, height: 20 },
  hitstun: 16,
});

export const HEAVY_SLASH: AttackDefinition = createAttack({
  name: 'Heavy Slash',
  startup: 16,
  active: 4,
  recovery: 24,
  damage: 24,
  hitbox: { x: 16, y: -60, width: 40, height: 24 },
  hitstun: 24,
  knockdown: true,
});

export const KICK: AttackDefinition = createAttack({
  name: 'Kick',
  startup: 5,
  active: 2,
  recovery: 10,
  damage: 6,
  hitbox: { x: 12, y: -24, width: 20, height: 12 },
  hitstun: 10,
  blockableLow: true,
});

export const CROUCH_LIGHT_SLASH: AttackDefinition = createAttack({
  name: 'Crouch Light Slash',
  startup: 3,
  active: 2,
  recovery: 6,
  damage: 5,
  hitbox: { x: 14, y: -20, width: 22, height: 12 },
  hitstun: 10,
  blockableHigh: false,
  blockableLow: true,
});

export const CROUCH_MEDIUM_SLASH: AttackDefinition = createAttack({
  name: 'Crouch Medium Slash',
  startup: 6,
  active: 3,
  recovery: 10,
  damage: 10,
  hitbox: { x: 16, y: -24, width: 30, height: 14 },
  hitstun: 14,
  blockableHigh: false,
  blockableLow: true,
});

export const CROUCH_HEAVY_SLASH: AttackDefinition = createAttack({
  name: 'Crouch Heavy Slash',
  startup: 12,
  active: 4,
  recovery: 18,
  damage: 18,
  hitbox: { x: 18, y: -28, width: 38, height: 16 },
  hitstun: 20,
  blockableHigh: false,
  blockableLow: true,
  knockdown: true,
});

export const CROUCH_KICK: AttackDefinition = createAttack({
  name: 'Crouch Kick',
  startup: 4,
  active: 2,
  recovery: 8,
  damage: 4,
  hitbox: { x: 12, y: -16, width: 20, height: 10 },
  hitstun: 8,
  blockableHigh: false,
  blockableLow: true,
});

export const JUMP_LIGHT_SLASH: AttackDefinition = createAttack({
  name: 'Jump Light Slash',
  startup: 4,
  active: Infinity,
  recovery: 0,
  damage: 8,
  hitbox: { x: 14, y: -52, width: 22, height: 14 },
  hitstun: 12,
  activeUntilLanding: true,
});

export const JUMP_MEDIUM_SLASH: AttackDefinition = createAttack({
  name: 'Jump Medium Slash',
  startup: 6,
  active: Infinity,
  recovery: 0,
  damage: 14,
  hitbox: { x: 16, y: -56, width: 30, height: 18 },
  hitstun: 16,
  activeUntilLanding: true,
});

export const JUMP_HEAVY_SLASH: AttackDefinition = createAttack({
  name: 'Jump Heavy Slash',
  startup: 10,
  active: Infinity,
  recovery: 0,
  damage: 20,
  hitbox: { x: 18, y: -60, width: 36, height: 22 },
  hitstun: 20,
  activeUntilLanding: true,
  knockdown: true,
});

export const JUMP_KICK: AttackDefinition = createAttack({
  name: 'Jump Kick',
  startup: 4,
  active: Infinity,
  recovery: 0,
  damage: 6,
  hitbox: { x: 12, y: -30, width: 20, height: 12 },
  hitstun: 10,
  activeUntilLanding: true,
});

export const PHASE_1_ATTACKS: AttackDefinition[] = [
  LIGHT_SLASH,
  MEDIUM_SLASH,
  HEAVY_SLASH,
  KICK,
];

export const PHASE_1_CROUCH_ATTACKS: AttackDefinition[] = [
  CROUCH_LIGHT_SLASH,
  CROUCH_MEDIUM_SLASH,
  CROUCH_HEAVY_SLASH,
  CROUCH_KICK,
];

export const PHASE_1_JUMP_ATTACKS: AttackDefinition[] = [
  JUMP_LIGHT_SLASH,
  JUMP_MEDIUM_SLASH,
  JUMP_HEAVY_SLASH,
  JUMP_KICK,
];

function isStandingState(state: CharacterState): boolean {
  return (
    state === CharacterState.IDLE ||
    state === CharacterState.WALK_FORWARD ||
    state === CharacterState.WALK_BACKWARD ||
    state === CharacterState.BLOCK_STAND
  );
}

function isCrouchState(state: CharacterState): boolean {
  return state === CharacterState.CROUCH || state === CharacterState.BLOCK_CROUCH;
}

function isJumpState(state: CharacterState): boolean {
  return (
    state === CharacterState.JUMP_RISE ||
    state === CharacterState.JUMP_APEX ||
    state === CharacterState.JUMP_FALL
  );
}

export function getAttackFromInput(
  input: InputState,
  state: CharacterState,
): AttackDefinition | null {
  if (isInputPressed(input, InputBit.LIGHT_SLASH)) {
    if (isCrouchState(state)) return CROUCH_LIGHT_SLASH;
    if (isJumpState(state)) return JUMP_LIGHT_SLASH;
    if (isStandingState(state)) return LIGHT_SLASH;
  }
  if (isInputPressed(input, InputBit.MEDIUM_SLASH)) {
    if (isCrouchState(state)) return CROUCH_MEDIUM_SLASH;
    if (isJumpState(state)) return JUMP_MEDIUM_SLASH;
    if (isStandingState(state)) return MEDIUM_SLASH;
  }
  if (isInputPressed(input, InputBit.HEAVY_SLASH)) {
    if (isCrouchState(state)) return CROUCH_HEAVY_SLASH;
    if (isJumpState(state)) return JUMP_HEAVY_SLASH;
    if (isStandingState(state)) return HEAVY_SLASH;
  }
  if (isInputPressed(input, InputBit.KICK)) {
    if (isCrouchState(state)) return CROUCH_KICK;
    if (isJumpState(state)) return JUMP_KICK;
    if (isStandingState(state)) return KICK;
  }
  return null;
}
