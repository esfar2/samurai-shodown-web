import { describe, it, expect, beforeEach } from 'vitest';
import { Container } from 'pixi.js';

import { ScreenShake } from '../../src/vfx/ScreenShake';

describe('ScreenShake', () => {
  let target: Container;
  let shaker: ScreenShake;

  beforeEach(() => {
    target = new Container();
    target.x = 100;
    target.y = 50;
    shaker = new ScreenShake();
    shaker.bind(target);
  });

  it('does not move the target before shaking', () => {
    expect(target.x).toBe(100);
    expect(target.y).toBe(50);
  });

  it('applies an offset when shaken', () => {
    shaker.shake(10);
    shaker.update(16);

    expect(target.x).not.toBe(100);
    expect(target.y).not.toBe(50);
  });

  it('decays back to the base position over time', () => {
    shaker.shake(10, 0.5);

    for (let i = 0; i < 20; i += 1) {
      shaker.update(16);
    }

    expect(target.x).toBe(100);
    expect(target.y).toBe(50);
    expect(shaker.currentIntensity).toBe(0);
  });

  it('returns the target to base position when unbound', () => {
    shaker.shake(10);
    shaker.update(16);
    shaker.unbind();

    expect(target.x).toBe(100);
    expect(target.y).toBe(50);
  });
});
