import { describe, it, expect } from 'vitest';

import { THEME, FONTS } from '../../src/ui/Theme';

describe('THEME', () => {
  it('exports a THEME object with MK11 dark palette colors', () => {
    expect(THEME.background).toBe(0x0a0a0a);
    expect(THEME.ink).toBe(0xf5f5f5);
    expect(THEME.accent).toBe(0xc9a227);
    expect(THEME.danger).toBe(0x8b0000);
    expect(THEME.healthP1).toBe(0x4ade80);
    expect(THEME.glow).toBe(0xff4500);
  });

  it('exports FONTS constants', () => {
    expect(FONTS.primary).toBe('monospace');
    expect(FONTS.titleSize).toBeGreaterThan(0);
  });
});
