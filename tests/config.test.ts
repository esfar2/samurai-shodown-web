import { describe, it, expect } from 'vitest';

import { CONFIG } from '../src/config';

describe('config', () => {
  it('exports the expected game constants', () => {
    expect(CONFIG.FPS).toBe(60);
    expect(CONFIG.FRAME_TIME).toBe(1000 / 60);
    expect(CONFIG.INTERNAL_WIDTH).toBe(320);
    expect(CONFIG.INTERNAL_HEIGHT).toBe(224);
    expect(CONFIG.GRAVITY).toBe(0.5);
    expect(CONFIG.GROUND_Y).toBe(110);
  });
});
