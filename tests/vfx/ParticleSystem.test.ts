import { describe, it, expect, beforeEach } from 'vitest';
import { Container } from 'pixi.js';

import { ParticleSystem } from '../../src/vfx/ParticleSystem';

describe('ParticleSystem', () => {
  let parent: Container;
  let system: ParticleSystem;

  beforeEach(() => {
    parent = new Container();
    system = new ParticleSystem(parent, 64);
  });

  it('adds its container to the parent', () => {
    expect(parent.children).toContain(system.container);
  });

  it('can emit a burst of particles', () => {
    system.emitBurst(100, 100, 8);
    expect(system.activeCount).toBe(8);
  });

  it('pools and reuses particles', () => {
    system.emitBurst(0, 0, 5, { lifeMin: 1, lifeMax: 1 });
    expect(system.activeCount).toBe(5);

    for (let i = 0; i < 3; i += 1) {
      system.update(16);
    }

    expect(system.activeCount).toBe(0);
    const totalAfterDeath = system.totalCount;

    system.emitBurst(0, 0, 3, { lifeMin: 10, lifeMax: 10 });
    expect(system.activeCount).toBe(3);
    expect(system.totalCount).toBe(totalAfterDeath);
  });

  it('particles die after their lifetime', () => {
    system.emitBurst(0, 0, 4, { lifeMin: 2, lifeMax: 2 });
    expect(system.activeCount).toBe(4);

    system.update(16);
    system.update(16);

    expect(system.activeCount).toBe(0);
  });

  it('respects the maximum particle count', () => {
    system = new ParticleSystem(parent, 4);
    system.emitBurst(0, 0, 10);
    expect(system.activeCount).toBeLessThanOrEqual(4);
  });
});
