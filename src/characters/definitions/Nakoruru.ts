import type { AttackDefinition } from '../../combat/CombatTypes';
import type { CharacterDefinition } from '../CharacterDefinition';
import { CharacterState } from '../../types/CharacterTypes';
import { InputBit } from '../../types/InputTypes';
import { QCF, QCB } from '../../input/CommandInterpreter';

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
  name: 'Nakoruru Light Slash',
  startup: 3,
  active: 2,
  recovery: 6,
  damage: 6,
  hitbox: { x: 12, y: -46, width: 20, height: 12 },
  hitstun: 10,
});

const standingMediumSlash = createAttack({
  name: 'Nakoruru Medium Slash',
  startup: 6,
  active: 3,
  recovery: 12,
  damage: 10,
  hitbox: { x: 14, y: -54, width: 26, height: 16 },
  hitstun: 14,
});

const standingHeavySlash = createAttack({
  name: 'Nakoruru Heavy Slash',
  startup: 12,
  active: 3,
  recovery: 20,
  damage: 18,
  hitbox: { x: 14, y: -54, width: 30, height: 18 },
  hitstun: 20,
  knockdown: true,
});

const standingKick = createAttack({
  name: 'Nakoruru Kick',
  startup: 4,
  active: 2,
  recovery: 8,
  damage: 5,
  hitbox: { x: 10, y: -22, width: 18, height: 10 },
  hitstun: 8,
  blockableLow: true,
});

const crouchLightSlash = createAttack({
  name: 'Nakoruru Crouch Light Slash',
  startup: 2,
  active: 2,
  recovery: 5,
  damage: 4,
  hitbox: { x: 12, y: -18, width: 20, height: 10 },
  hitstun: 8,
  blockableHigh: false,
  blockableLow: true,
});

const crouchMediumSlash = createAttack({
  name: 'Nakoruru Crouch Medium Slash',
  startup: 5,
  active: 3,
  recovery: 9,
  damage: 8,
  hitbox: { x: 14, y: -22, width: 26, height: 12 },
  hitstun: 12,
  blockableHigh: false,
  blockableLow: true,
});

const crouchHeavySlash = createAttack({
  name: 'Nakoruru Crouch Heavy Slash',
  startup: 10,
  active: 3,
  recovery: 16,
  damage: 14,
  hitbox: { x: 14, y: -26, width: 32, height: 14 },
  hitstun: 18,
  blockableHigh: false,
  blockableLow: true,
  knockdown: true,
});

const crouchKick = createAttack({
  name: 'Nakoruru Crouch Kick',
  startup: 3,
  active: 2,
  recovery: 7,
  damage: 4,
  hitbox: { x: 10, y: -14, width: 18, height: 10 },
  hitstun: 8,
  blockableHigh: false,
  blockableLow: true,
});

const jumpLightSlash = createAttack({
  name: 'Nakoruru Jump Light Slash',
  startup: 3,
  active: Infinity,
  recovery: 0,
  damage: 6,
  hitbox: { x: 12, y: -50, width: 20, height: 12 },
  hitstun: 10,
  activeUntilLanding: true,
});

const jumpMediumSlash = createAttack({
  name: 'Nakoruru Jump Medium Slash',
  startup: 5,
  active: Infinity,
  recovery: 0,
  damage: 10,
  hitbox: { x: 14, y: -54, width: 26, height: 16 },
  hitstun: 14,
  activeUntilLanding: true,
});

const jumpHeavySlash = createAttack({
  name: 'Nakoruru Jump Heavy Slash',
  startup: 8,
  active: Infinity,
  recovery: 0,
  damage: 16,
  hitbox: { x: 14, y: -54, width: 30, height: 18 },
  hitstun: 18,
  activeUntilLanding: true,
  knockdown: true,
});

const jumpKick = createAttack({
  name: 'Nakoruru Jump Kick',
  startup: 4,
  active: Infinity,
  recovery: 0,
  damage: 5,
  hitbox: { x: 10, y: -28, width: 18, height: 10 },
  hitstun: 8,
  activeUntilLanding: true,
});

const annuMutsube = createAttack({
  name: 'Annu Mutsube',
  startup: 10,
  active: 8,
  recovery: 24,
  damage: 20,
  hitbox: { x: 10, y: -30, width: 50, height: 20 },
  hitstun: 20,
  blockableHigh: false,
  blockableLow: true,
  knockdown: true,
  state: CharacterState.ATTACK_SPECIAL,
});

const reraMutsube = createAttack({
  name: 'Rera Mutsube',
  startup: 12,
  active: 8,
  recovery: 28,
  damage: 22,
  hitbox: { x: 16, y: -65, width: 34, height: 40 },
  hitstun: 22,
  knockdown: true,
  state: CharacterState.ATTACK_SPECIAL,
});

const weaponFlippingTechnique = createAttack({
  name: 'Weapon Flipping Technique',
  startup: 8,
  active: 8,
  recovery: 60,
  damage: 38,
  hitbox: { x: 18, y: -60, width: 56, height: 56 },
  hitstun: 30,
  knockdown: true,
  blockableHigh: true,
  blockableLow: true,
  disarm: true,
  requiresRage: true,
  rageCost: 'all',
  state: CharacterState.ATTACK_SPECIAL,
});

const lightningBlade = createAttack({
  name: 'Lightning Blade',
  startup: 4,
  active: 6,
  recovery: 40,
  damage: 0,
  hitbox: { x: 18, y: -50, width: 120, height: 40 },
  hitstun: 40,
  knockdown: true,
  unblockable: true,
  requiresRageExplosion: true,
  damageScaleFromExplosionGauge: 0.6,
  state: CharacterState.ISSEN,
});

export const NAKORURU: CharacterDefinition = {
  id: 'nakoruru',
  name: 'Nakoruru',
  archetype: 'Rushdown',
  description: 'A swift fighter who closes gaps quickly with short, rapid dagger strikes.',
  health: 90,
  walkSpeed: 2.5,
  jumpVelocity: -9,
  hurtbox: { x: 0, y: 0, width: 28, height: 56 },
  color: 0xff69b4,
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
  specialMoves: [
    { name: 'Annu Mutsube', command: { motion: QCB, button: InputBit.HEAVY_SLASH }, attack: annuMutsube },
    { name: 'Rera Mutsube', command: { motion: QCF, button: InputBit.HEAVY_SLASH }, attack: reraMutsube },
    { name: 'Weapon Flipping Technique', command: { motion: QCF, button: InputBit.MEDIUM_SLASH | InputBit.HEAVY_SLASH }, attack: weaponFlippingTechnique },
    { name: 'Lightning Blade', command: { motion: [], button: InputBit.LIGHT_SLASH | InputBit.MEDIUM_SLASH }, attack: lightningBlade },
  ],
};
