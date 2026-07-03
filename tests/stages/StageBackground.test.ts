import { describe, it, expect, beforeEach } from 'vitest';
import { Container, Graphics } from 'pixi.js';

import { StageBackground } from '../../src/stages/StageBackground';

describe('StageBackground', () => {
  let parent: Container;
  let background: StageBackground;

  beforeEach(() => {
    parent = new Container();
    background = new StageBackground(parent);
  });

  it('adds its container to the parent', () => {
    expect(parent.children).toContain(background.container);
  });

  it('draws a gradient sky, silhouette, and vignette as Graphics children', () => {
    const graphicsChildren = background.container.children.filter(
      (child) => child instanceof Graphics,
    );
    expect(graphicsChildren.length).toBe(3);
  });
});
