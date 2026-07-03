import { describe, it, expect, beforeEach } from 'vitest';
import { Container } from 'pixi.js';

import { HitEffects } from '../../src/vfx/HitEffects';
import { Character } from '../../src/characters/Character';
import { CONFIG } from '../../src/config';
import { HAOHMARU } from '../../src/characters/definitions/Haohmaru';
import { NAKORURU } from '../../src/characters/definitions/Nakoruru';

describe('HitEffects', () => {
  let parent: Container;
  let effects: HitEffects;

  beforeEach(() => {
    parent = new Container();
    effects = new HitEffects(parent);
  });

  it('emits particles on hit', () => {
    const attacker = new Character({ x: 80, y: CONFIG.GROUND_Y, facing: 'right', definition: HAOHMARU });
    const defender = new Character({ x: 120, y: CONFIG.GROUND_Y, facing: 'left', definition: NAKORURU });

    effects.hit(attacker, defender);

    expect(parent.children[0].children.length).toBeGreaterThan(0);
  });

  it('emits particles on block', () => {
    const defender = new Character({ x: 120, y: CONFIG.GROUND_Y, facing: 'left', definition: NAKORURU });

    effects.block(defender, 'right');

    expect(parent.children[0].children.length).toBeGreaterThan(0);
  });

  it('emits particles on land', () => {
    const character = new Character({ x: 100, y: CONFIG.GROUND_Y, facing: 'right', definition: HAOHMARU });

    effects.land(character);

    expect(parent.children[0].children.length).toBeGreaterThan(0);
  });

  it('emits particles on walk dust', () => {
    const character = new Character({ x: 100, y: CONFIG.GROUND_Y, facing: 'right', definition: HAOHMARU });

    effects.walkDust(character);

    expect(parent.children[0].children.length).toBeGreaterThan(0);
  });
});
