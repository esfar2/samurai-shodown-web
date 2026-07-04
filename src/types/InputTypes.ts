export enum InputBit {
  UP = 1 << 0,
  DOWN = 1 << 1,
  LEFT = 1 << 2,
  RIGHT = 1 << 3,
  LIGHT_SLASH = 1 << 4,
  MEDIUM_SLASH = 1 << 5,
  HEAVY_SLASH = 1 << 6,
  KICK = 1 << 7,
  CONFIRM = 1 << 8,
  BACK = 1 << 9,
  DEBUG = 1 << 10,
}

export type InputState = number;

export enum GameButton {
  UP = 'up',
  DOWN = 'down',
  LEFT = 'left',
  RIGHT = 'right',
  LIGHT_SLASH = 'lightSlash',
  MEDIUM_SLASH = 'mediumSlash',
  HEAVY_SLASH = 'heavySlash',
  KICK = 'kick',
  CONFIRM = 'confirm',
  BACK = 'back',
  DEBUG = 'debug',
}

export function isInputPressed(state: InputState, bit: InputBit): boolean {
  return (state & bit) === bit;
}
