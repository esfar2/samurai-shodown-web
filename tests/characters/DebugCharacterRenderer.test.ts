import { describe, it, expect, vi, beforeEach } from 'vitest';

import { Character } from '../../src/characters/Character';
import { DebugCharacterRenderer } from '../../src/characters/DebugCharacterRenderer';
import { CONFIG } from '../../src/config';
import { HAOHMARU } from '../../src/characters/definitions/Haohmaru';
import { NAKORURU } from '../../src/characters/definitions/Nakoruru';
import type { Container } from 'pixi.js';

interface MockGraphics {
  rect: (x: number, y: number, w: number, h: number) => MockGraphics;
  circle: (x: number, y: number, r: number) => MockGraphics;
  poly: (points: number[]) => MockGraphics;
  fill: (color: number | { color: number; alpha: number }) => MockGraphics;
  moveTo: (x: number, y: number) => MockGraphics;
  lineTo: (x: number, y: number) => MockGraphics;
  stroke: (style: { width: number; color: number }) => MockGraphics;
  clear: () => MockGraphics;
}

interface MockText {
  text: string;
  x: number;
  y: number;
  anchor: { set: () => void };
  style: { fill: number | string };
}

const mockPixi = vi.hoisted(() => {
  const calls = {
    rect: [] as Array<{ x: number; y: number; w: number; h: number }>,
    circle: [] as Array<{ x: number; y: number; r: number }>,
    poly: [] as number[][],
    fill: [] as Array<number | { color: number; alpha: number }>,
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
      circle: vi.fn((x: number, y: number, r: number) => {
        calls.circle.push({ x, y, r });
        return g;
      }),
      poly: vi.fn((points: number[]) => {
        calls.poly.push([...points]);
        return g;
      }),
      fill: vi.fn((color: number | { color: number; alpha: number }) => {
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

  const textInstances: MockText[] = [];

  const Text = vi.fn(({ text }: { text: string }) => {
    const t: MockText = {
      text,
      x: 0,
      y: 0,
      anchor: { set: vi.fn() },
      style: { fill: 0xffffff },
    };
    textInstances.push(t);
    return t;
  });

  const Container = vi.fn(() => ({
    addChild: vi.fn(),
  }));

  return { calls, graphicsInstances, textInstances, Graphics, Text, Container };
});

vi.mock('pixi.js', () => ({
  Graphics: mockPixi.Graphics,
  Text: mockPixi.Text,
  Container: mockPixi.Container,
}));

describe('DebugCharacterRenderer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPixi.calls.rect.length = 0;
    mockPixi.calls.circle.length = 0;
    mockPixi.calls.poly.length = 0;
    mockPixi.calls.fill.length = 0;
    mockPixi.calls.moveTo.length = 0;
    mockPixi.calls.lineTo.length = 0;
    mockPixi.calls.stroke.length = 0;
    mockPixi.calls.clear = 0;
    mockPixi.graphicsInstances.length = 0;
    mockPixi.textInstances.length = 0;
  });

  it('creates one Graphics instance, one Text instance, and adds them to the container', () => {
    const container = mockPixi.Container() as unknown as Container;

    new DebugCharacterRenderer(container);

    expect(mockPixi.Graphics).toHaveBeenCalledTimes(1);
    expect(mockPixi.Text).toHaveBeenCalledTimes(1);
    expect(container.addChild).toHaveBeenCalledTimes(2);
    expect(container.addChild).toHaveBeenCalledWith(mockPixi.graphicsInstances[0]);
    expect(container.addChild).toHaveBeenCalledWith(mockPixi.textInstances[0]);
  });

  it('draws a stylized silhouette with the character color when debug is off', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, false);
    const character = new Character({ x: 100, y: 200, facing: 'right', definition: HAOHMARU });

    renderer.render(character);

    expect(mockPixi.calls.circle.length).toBeGreaterThan(0);
    expect(mockPixi.calls.poly.length).toBeGreaterThan(0);
    expect(mockPixi.calls.fill).toContainEqual({ color: HAOHMARU.color, alpha: 0.2 });
    expect(mockPixi.calls.stroke.some((s) => s.color === HAOHMARU.color)).toBe(true);
  });

  it('does not draw the hurtbox when debug is off', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, false);
    const character = new Character({ x: 100, y: 200, facing: 'right', definition: HAOHMARU });

    renderer.render(character);

    expect(mockPixi.calls.stroke.some((s) => s.color === 0x00ff00)).toBe(false);
  });

  it('draws the hurtbox in green when debug is on', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, true);
    const character = new Character({ x: 100, y: 200, facing: 'right', definition: HAOHMARU });

    renderer.render(character);

    expect(mockPixi.calls.stroke).toContainEqual({ width: 1, color: 0x00ff00 });
  });

  it('draws the character silhouette at the expected bounds using definition color', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, false);
    const character = new Character({ x: 100, y: 200, facing: 'right', definition: HAOHMARU });

    renderer.render(character);

    expect(mockPixi.graphicsInstances[0].clear).toHaveBeenCalledTimes(1);
    expect(mockPixi.calls.fill).toContainEqual({ color: HAOHMARU.color, alpha: 0.2 });
  });

  it('draws Nakoruru smaller using her definition hurtbox', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, false);
    const character = new Character({ x: 100, y: 200, facing: 'right', definition: NAKORURU });

    renderer.render(character);

    expect(mockPixi.calls.fill).toContainEqual({ color: NAKORURU.color, alpha: 0.2 });
  });

  it('draws the facing indicator pointing right when facing is right', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, false);
    const character = new Character({ x: 100, y: 200, facing: 'right', definition: HAOHMARU });

    renderer.render(character);

    const tail = mockPixi.calls.moveTo[0];
    const head = mockPixi.calls.lineTo[0];

    expect(tail.x).toBeLessThan(head.x);
  });

  it('draws the facing indicator pointing left when facing is left', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, false);
    const character = new Character({ x: 100, y: 200, facing: 'left', definition: HAOHMARU });

    renderer.render(character);

    const tail = mockPixi.calls.moveTo[0];
    const head = mockPixi.calls.lineTo[0];

    expect(tail.x).toBeGreaterThan(head.x);
  });

  it('draws active hitboxes in yellow when debug is on', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, true);
    const character = new Character({
      x: 100,
      y: 200,
      facing: 'right',
      definition: HAOHMARU,
    });

    character.startAttack(HAOHMARU.moves.lightSlash);
    for (let i = 0; i < HAOHMARU.moves.lightSlash.startup; i += 1) {
      character.update(0, CONFIG.FRAME_TIME);
    }

    renderer.render(character);

    expect(character.activeHitboxes.length).toBe(1);
    expect(mockPixi.calls.fill).toContain(0xffff00);
  });

  it('draws a health bar above the character when debug is on', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, true);
    const character = new Character({ x: 100, y: 200, facing: 'right', definition: HAOHMARU });

    renderer.render(character);

    expect(mockPixi.calls.fill).toContain(0xff0000);
    expect(mockPixi.calls.fill).toContain(0x00ff00);
  });

  it('shows the character name above the head', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, false);
    const character = new Character({ x: 100, y: 200, facing: 'right', definition: HAOHMARU });

    renderer.render(character);

    const label = mockPixi.textInstances[0];
    expect(label.text).toBe(HAOHMARU.name.toUpperCase());
    expect(label.x).toBe(100);
    expect(label.y).toBe(200 - HAOHMARU.hurtbox.height - 18);
  });

  it('reuses the same Graphics instance across multiple render calls', () => {
    const container = mockPixi.Container() as unknown as Container;
    const renderer = new DebugCharacterRenderer(container, false);
    const character = new Character({ x: 50, y: 150, facing: 'right', definition: HAOHMARU });

    renderer.render(character);
    renderer.render(character);

    expect(mockPixi.Graphics).toHaveBeenCalledTimes(1);
    expect(mockPixi.graphicsInstances[0].clear).toHaveBeenCalledTimes(2);
  });
});
