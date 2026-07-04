export const THEME = {
  background: 0x0a0a0a,
  surface: 0x141414,
  panel: 0x1e1e1e,
  ink: 0xf5f5f5,
  muted: 0x888888,
  accent: 0xc9a227, // bronze/gold
  danger: 0x8b0000, // deep blood red
  healthP1: 0x4ade80, // sickly green
  healthP2: 0x4ade80,
  healthLow: 0xef4444,
  timer: 0xf5f5f5,
  ko: 0x8b0000,
  glow: 0xff4500, // orange-red glow
  pow: 0xffcc00, // rage gauge yellow
} as const;

export const FONTS = {
  primary: 'monospace',
  titleSize: 28,
  hudNameSize: 10,
  hudTimerSize: 20,
  menuItemSize: 16,
  menuHintSize: 10,
  overlaySize: 32,
  announceSize: 24,
} as const;
