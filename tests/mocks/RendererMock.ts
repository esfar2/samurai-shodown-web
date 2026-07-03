import { vi } from 'vitest';
import type { Renderer } from '../../src/Renderer';

export function createMockRenderer(container: HTMLElement): Renderer {
  const canvas = document.createElement('canvas');

  return {
    init: vi.fn().mockImplementation(() => {
      container.appendChild(canvas);
      return Promise.resolve();
    }),
    clear: vi.fn(),
    destroy: vi.fn(),
    stage: { removeChildren: vi.fn(), addChild: vi.fn() },
    container,
    app: { canvas },
  } as unknown as Renderer;
}
