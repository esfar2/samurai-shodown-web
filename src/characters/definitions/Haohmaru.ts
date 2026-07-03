import type { AttackDefinition } from '../../combat/CombatTypes';
import type { CharacterDefinition } from '../CharacterDefinition';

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

const standingLightSlash = createAttack({
  name: 'Haohmaru Light Slash',
  startup: 5,
  active: 2,
  recovery: 10,
  damage: 10,
  hitbox: { x: 16, y: -48, width: 28, height: 16 },
  hitstun: 12,
});

const standingMediumSlash = createAttack({
  name: 'Haohmaru Medium Slash',
  startup: 10,
  active: 3,
  recovery: 18,
  damage: 18,
  hitbox: { x: 18, y: -56, width: 40, height: 22 },
  hitstun: 16,
});

const standingHeavySlash = createAttack({
  name: 'Haohmaru Heavy Slash',
  startup: 16,
  active: 4,
  recovery: 24,
  damage: 24,
  hitbox: { x: 18, y: -60, width: 44, height: 24 },
  hitstun: 24,
  knockdown: true,
});

const standingKick = createAttack({
  name: 'Haohmaru Kick',
  startup: 6,
  active: 2,
  recovery: 12,
  damage: 8,
  hitbox: { x: 14, y: -24, width: 24, height: 14 },
  hitstun: 10,
  blockableLow: true,
});

const crouchLightSlash = createAttack({
  name: 'Haohmaru Crouch Light Slash',
  startup: 4,
  active: 2,
  recovery: 8,
  damage: 6,
  hitbox: { x: 14, y: -20, width: 26, height: 12 },
  hitstun: 10,
  blockableHigh: false,
  blockableLow: true,
});

const crouchMediumSlash = createAttack({
  name: 'Haohmaru Crouch Medium Slash',
  startup: 8,
  active: 3,
  recovery: 14,
  damage: 12,
  hitbox: { x: 16, y: -24, width: 34, height: 16 },
  hitstun: 14,
  blockableHigh: false,
  blockableLow: true,
});

const crouchHeavySlash = createAttack({
  name: 'Haohmaru Crouch Heavy Slash',
  startup: 14,
  active: 4,
  recovery: 22,
  damage: 20,
  hitbox: { x: 18, y: -28, width: 42, height: 18 },
  hitstun: 20,
  blockableHigh: false,
  blockableLow: true,
  knockdown: true,
});

const crouchKick = createAttack({
  name: 'Haohmaru Crouch Kick',
  startup: 5,
  active: 2,
  recovery: 10,
  damage: 6,
  hitbox: { x: 12, y: -16, width: 22, height: 10 },
  hitstun: 8,
  blockableHigh: false,
  blockableLow: true,
});

const jumpLightSlash = createAttack({
  name: 'Haohmaru Jump Light Slash',
  startup: 5,
  active: Infinity,
  recovery: 0,
  damage: 10,
  hitbox: { x: 16, y: -52, width: 26, height: 14 },
  hitstun: 12,
  activeUntilLanding: true,
});

const jumpMediumSlash = createAttack({
  name: 'Haohmaru Jump Medium Slash',
  startup: 8,
  active: Infinity,
  recovery: 0,
  damage: 16,
  hitbox: { x: 18, y: -56, width: 34, height: 18 },
  hitstun: 16,
  activeUntilLanding: true,
});

const jumpHeavySlash = createAttack({
  name: 'Haohmaru Jump Heavy Slash',
  startup: 12,
  active: Infinity,
  recovery: 0,
  damage: 22,
  hitbox: { x: 20, y: -60, width: 40, height: 22 },
  hitstun: 20,
  activeUntilLanding: true,
  knockdown: true,
});

const jumpKick = createAttack({
  name: 'Haohmaru Jump Kick',
  startup: 5,
  active: Infinity,
  recovery: 0,
  damage: 8,
  hitbox: { x: 14, y: -30, width: 22, height: 12 },
  hitstun: 10,
  activeUntilLanding: true,
});

export const HAOHMARU: CharacterDefinition = {
  id: 'haohmaru',
  name: 'Haohmaru',
  archetype: 'All-Rounder',
  description: 'A wandering swordsman who wields a katana with balanced power and range.',
  health: 100,
  walkSpeed: 2,
  jumpVelocity: -8,
  hurtbox: { x: 0, y: 0, width: 32, height: 64 },
  color: 0xff0000,
  moves: {
    lightSlash: standingLightSlash,
    mediumSlash: standingMediumSlash,
    heavySlash: standingHeavySlash,
    kick: standingKick,
    crouchLightSlash,
    crouchMediumSlash,
    crouchHeavySlash,
    crouchKick,
    jumpLightSlash,
    jumpMediumSlash,
    jumpHeavySlash,
    jumpKick,
  },
};
