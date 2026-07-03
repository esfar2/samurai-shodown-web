import { describe, it, expect, vi, beforeEach } from 'vitest';

import { Character } from '../../src/characters/Character';
import { DebugCharacterRenderer } from '../../src/characters/DebugCharacterRenderer';
import { CONFIG } from '../../src/config';
import { LIGHT_SLASH } from '../../src/combat/AttackDefinition';
import type { Container } from 'pixi.js';

interface MockGraphics {
  rect: (x: number, y: number, w: number, h: number) => MockGraphics;
  fill: (color: number) => MockGraphics;
  moveTo: (x: number, y: number) => MockGraphics;
  lineTo: (x: number, y: number) => MockGraphics;
  stroke: (style: { width: number; color: number }) => MockGraphics;
  clear: () => MockGraphics;
}

const mockPixi = vi.hoisted(() => {
  const calls = {
    rect: [] as Array<{ x: number; y: number; w: number; h: number }>,
    fill: [] as number[],
    moveTo: [] as Array<{ x: number; y: number }>,
    lineTo: [] as Array<{ x: number; y: number }>,
    stroke: [] as Array<{ width: number; color: number }>,
    clear: 0,
  };

  const createGraphics = (): MockGraphics => {
    const g: MockGraphics = {
      rect: vi.fn((x: number, y: number, w: number, h: number) => {
        calls.rect.push({ x, y, w, h });
        return g;
      }),
      fill: vi.fn((color: number) => {
        calls.fill.push(color);
        return g;
      }),
      moveTo: vi.fn((x: number, y: number) => {
        calls.moveTo.push({ x, y });
        return g;
      }),
      lineTo: vi.fn((x: number, y: number) => {
        calls.lineTo.push({ x, y });
        return g;
      }),
      stroke: vi.fn((style: { width: number; color: number }) => {
        calls.stroke.push(style);
        return g;
      }),
      clear: vi.fn(() => {
        calls.clear += 1;
        return g;
      }),
    };
    return g;
  };

  const graphicsInstances: ReturnType<typeof createGraphics>[] = [];

  const Graphics = vi.fn(() => {
    const g = createGraphics();
    graphicsInstances.push(g);
    return g;
  });

  const Container = vi.fn(() => ({
    addChild: vi.fn(),
  }));

  return { calls, graphicsInstances, Graphics, Container };
});

vi.mock('pixi.js', () => ({
  Graphics: mockPixi.Graphics,
  Container: mockPixi.Container,
}));

describe('DebugCharacterRenderer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPixi.calls.rect.length = 0;
    mockPixi.calls.fill.length = 0;
    mockPixi.calls.moveTo.length = 0;
    mockPixi.calls.lineTo.length = 0;
    mockPixi.calls.stroke.length = 0;
    mockPixi.calls.clear = 0;
    mockPixi.graphicsInstances.length = 0;
  });

  it('creates one Graphics instance and adds it to the container in the constructor', () => {
    const container = mockPixi.Container() as unknown as Container;

    new DebugCharacterRenderer(container, 0xff0000);

    expect(mockPixi.Graphics).toHaveBeenCalledTimes(1);
    expect(container.addChild).toHaveBeenCalledTimes(1);
    expect(container.addChild).toHaveBeenCalledWith(mockPixi.graphicsInstances[0]);
  });

  it('draws the hurtbox in green', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, 0xff0000);
    const character = new Character({ x: 100, y: 200, facing: 'right' });

    renderer.render(character);

    expect(mockPixi.calls.rect[0]).toEqual({ x: 84, y: 136, w: 32, h: 64 });
    expect(mockPixi.calls.stroke[0]).toEqual({ width: 1, color: 0x00ff00 });
  });

  it('draws the character rectangle at the expected bounds', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, 0x00ff00);
    const character = new Character({ x: 100, y: 200, facing: 'right' });

    renderer.render(character);

    expect(mockPixi.graphicsInstances[0].clear).toHaveBeenCalledTimes(1);
    expect(mockPixi.calls.rect[1]).toEqual({ x: 84, y: 136, w: 32, h: 64 });
    expect(mockPixi.calls.fill[0]).toBe(0x00ff00);
  });

  it('draws the facing indicator pointing right when facing is right', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, 0xff0000);
    const character = new Character({ x: 100, y: 200, facing: 'right' });

    renderer.render(character);

    const tail = mockPixi.calls.moveTo[0];
    const head = mockPixi.calls.lineTo[0];

    expect(tail).toEqual({ x: 88, y: 168 });
    expect(head).toEqual({ x: 112, y: 168 });
    expect(head.x).toBeGreaterThan(tail.x);
  });

  it('draws the facing indicator pointing left when facing is left', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, 0xff0000);
    const character = new Character({ x: 100, y: 200, facing: 'left' });

    renderer.render(character);

    const tail = mockPixi.calls.moveTo[0];
    const head = mockPixi.calls.lineTo[0];

    expect(tail).toEqual({ x: 112, y: 168 });
    expect(head).toEqual({ x: 88, y: 168 });
    expect(head.x).toBeLessThan(tail.x);
  });

  it('draws active hitboxes in yellow', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, 0xff0000);
    const character = new Character({ x: 100, y: 200, facing: 'right' });

    character.startAttack(LIGHT_SLASH);
    for (let i = 0; i < LIGHT_SLASH.startup; i += 1) {
      character.update(0, CONFIG.FRAME_TIME);
    }

    renderer.render(character);

    expect(character.activeHitboxes.length).toBe(1);
    const hitbox = character.activeHitboxes[0];
    const drawn = mockPixi.calls.rect.find((r) => r.x === hitbox.x && r.y === hitbox.y);
    expect(drawn).toBeDefined();
    expect(mockPixi.calls.fill).toContain(0xffff00);
  });

  it('draws a health bar above the character', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, 0xff0000);
    const character = new Character({ x: 100, y: 200, facing: 'right' });

    renderer.render(character);

    const barY = 200 - CONFIG.CHARACTER_HEIGHT - 8;
    expect(mockPixi.calls.rect).toContainEqual({ x: 84, y: barY, w: 32, h: 4 });
    expect(mockPixi.calls.fill).toContain(0xff0000);
    expect(mockPixi.calls.fill).toContain(0x00ff00);
  });

  it('reuses the same Graphics instance across multiple render calls', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, 0x0000ff);
    const character = new Character({ x: 50, y: 150, facing: 'right' });

    renderer.render(character);
    renderer.render(character);

    expect(mockPixi.Graphics).toHaveBeenCalledTimes(1);
    expect(mockPixi.graphicsInstances[0].clear).toHaveBeenCalledTimes(2);
  });
});
