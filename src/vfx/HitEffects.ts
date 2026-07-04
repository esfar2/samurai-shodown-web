import type { Container } from 'pixi.js';

import { ParticleSystem } from './ParticleSystem';
import type { Character } from '../characters/Character';
import type { Box } from '../combat/CombatTypes';

export class HitEffects {
  private readonly particles: ParticleSystem;

  constructor(parent: Container) {
    this.particles = new ParticleSystem(parent, 512);
  }

  hit(attacker: Character, defender: Character): void {
    const point = this.impactPoint(defender.hurtbox, attacker.facing);

    // Yellow/red hit sparks
    this.particles.emitBurst(point.x, point.y, 10, {
      speedMin: 1,
      speedMax: 4,
      lifeMin: 8,
      lifeMax: 18,
      colors: [0xffd700, 0xff4500, 0xffffff],
      sizeMin: 1,
      sizeMax: 3,
      angleMin: -Math.PI * 0.4,
      angleMax: Math.PI * 0.4,
    });

    // Blood spray
    this.particles.emitBurst(point.x, point.y, 8, {
      speedMin: 0.8,
      speedMax: 3,
      lifeMin: 10,
      lifeMax: 22,
      colors: [0x8b0000, 0xb91c1c, 0xff0000],
      sizeMin: 1,
      sizeMax: 2.5,
      angleMin: -Math.PI * 0.3,
      angleMax: Math.PI * 0.3,
    });
  }

  block(defender: Character, attackerFacing: 'left' | 'right'): void {
    const point = this.impactPoint(defender.hurtbox, attackerFacing);

    this.particles.emitBurst(point.x, point.y, 8, {
      speedMin: 1,
      speedMax: 3,
      lifeMin: 6,
      lifeMax: 14,
      colors: [0x00bfff, 0xe0f7fa, 0xffffff],
      sizeMin: 1,
      sizeMax: 2,
      angleMin: -Math.PI * 0.35,
      angleMax: Math.PI * 0.35,
    });
  }

  justDefense(defender: Character, attackerFacing: 'left' | 'right'): void {
    const point = this.impactPoint(defender.hurtbox, attackerFacing);

    this.particles.emitBurst(point.x, point.y, 14, {
      speedMin: 2,
      speedMax: 5,
      lifeMin: 8,
      lifeMax: 18,
      colors: [0xffd700, 0xfffacd, 0xffffff],
      sizeMin: 1.2,
      sizeMax: 3,
      angleMin: -Math.PI * 0.5,
      angleMax: Math.PI * 0.5,
    });
  }

  guardBreak(defender: Character, attackerFacing: 'left' | 'right'): void {
    const point = this.impactPoint(defender.hurtbox, attackerFacing);

    this.particles.emitBurst(point.x, point.y, 18, {
      speedMin: 2.5,
      speedMax: 6,
      lifeMin: 10,
      lifeMax: 24,
      colors: [0xff4500, 0xff0000, 0xffffff, 0xffd700],
      sizeMin: 1.5,
      sizeMax: 4,
      angleMin: -Math.PI * 0.5,
      angleMax: Math.PI * 0.5,
    });
  }

  land(character: Character): void {
    const x = character.position.x;
    const y = character.position.y;

    this.particles.emitBurst(x, y, 6, {
      speedMin: 0.3,
      speedMax: 1.5,
      lifeMin: 12,
      lifeMax: 24,
      colors: [0x5c4033, 0x8b7355, 0xa9a9a9],
      sizeMin: 1,
      sizeMax: 3,
      angleMin: Math.PI,
      angleMax: Math.PI * 2,
    });
  }

  walkDust(character: Character): void {
    const behindX =
      character.position.x + (character.facing === 'right' ? -6 : 6);
    const y = character.position.y - 2;

    this.particles.emitBurst(behindX, y, 2, {
      speedMin: 0.2,
      speedMax: 0.8,
      lifeMin: 8,
      lifeMax: 16,
      colors: [0x6b5b4f, 0x8b7355],
      sizeMin: 0.8,
      sizeMax: 1.5,
      angleMin: Math.PI,
      angleMax: Math.PI * 2,
    });
  }

  update(_dt: number): void {
    this.particles.update(_dt);
  }

  destroy(): void {
    this.particles.destroy();
  }

  private impactPoint(hurtbox: Box, attackerFacing: 'left' | 'right'): { x: number; y: number } {
    const x =
      attackerFacing === 'right'
        ? hurtbox.x
        : hurtbox.x + hurtbox.width;
    const y = hurtbox.y + hurtbox.height * 0.45;
    return { x, y };
  }
}
