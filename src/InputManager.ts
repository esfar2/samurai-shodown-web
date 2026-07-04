import { GameButton, InputBit, InputState } from './types/InputTypes';

const DEFAULT_KEYBOARD_BINDINGS: Record<GameButton, string> = {
  [GameButton.UP]: 'ArrowUp',
  [GameButton.DOWN]: 'ArrowDown',
  [GameButton.LEFT]: 'ArrowLeft',
  [GameButton.RIGHT]: 'ArrowRight',
  [GameButton.LIGHT_SLASH]: 'KeyA',
  [GameButton.MEDIUM_SLASH]: 'KeyS',
  [GameButton.HEAVY_SLASH]: 'KeyD',
  [GameButton.KICK]: 'KeyF',
  [GameButton.CONFIRM]: 'Enter',
  [GameButton.BACK]: 'Escape',
  [GameButton.DEBUG]: 'Backquote',
};

export const PLAYER2_KEYBOARD_BINDINGS: Record<GameButton, string> = {
  [GameButton.UP]: 'Numpad8',
  [GameButton.DOWN]: 'Numpad2',
  [GameButton.LEFT]: 'Numpad4',
  [GameButton.RIGHT]: 'Numpad6',
  [GameButton.LIGHT_SLASH]: 'Numpad7',
  [GameButton.MEDIUM_SLASH]: 'Numpad9',
  [GameButton.HEAVY_SLASH]: 'Numpad1',
  [GameButton.KICK]: 'Numpad3',
  [GameButton.CONFIRM]: 'NumpadEnter',
  [GameButton.BACK]: 'NumpadDecimal',
  [GameButton.DEBUG]: 'Backquote',
};

export class InputManager {
  private keys = new Map<string, boolean>();
  private lastPressed = new Map<string, number>();
  private counter = 0;

  private readonly onKeyDown = (e: KeyboardEvent): void => {
    this.handleKeyDown(e.code);
    if (Object.values(this.bindings).includes(e.code)) {
      e.preventDefault();
    }
  };

  private readonly onKeyUp = (e: KeyboardEvent): void => {
    this.handleKeyUp(e.code);
    if (Object.values(this.bindings).includes(e.code)) {
      e.preventDefault();
    }
  };

  constructor(
    private bindings: Record<GameButton, string> = DEFAULT_KEYBOARD_BINDINGS,
    private readonly gamepadIndex?: number,
  ) {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
  }

  handleKeyDown(code: string): void {
    const wasPressed = this.keys.get(code) === true;
    this.keys.set(code, true);
    if (!wasPressed) {
      this.lastPressed.set(code, ++this.counter);
    }
  }

  handleKeyUp(code: string): void {
    this.keys.set(code, false);
  }

  poll(): InputState {
    const gp = this.pollGamepad();
    const raw = {
      up: this.isPressed(GameButton.UP) || !!(gp & InputBit.UP),
      down: this.isPressed(GameButton.DOWN) || !!(gp & InputBit.DOWN),
      left: this.isPressed(GameButton.LEFT) || !!(gp & InputBit.LEFT),
      right: this.isPressed(GameButton.RIGHT) || !!(gp & InputBit.RIGHT),
      lightSlash:
        this.isPressed(GameButton.LIGHT_SLASH) || !!(gp & InputBit.LIGHT_SLASH),
      mediumSlash:
        this.isPressed(GameButton.MEDIUM_SLASH) ||
        !!(gp & InputBit.MEDIUM_SLASH),
      heavySlash:
        this.isPressed(GameButton.HEAVY_SLASH) || !!(gp & InputBit.HEAVY_SLASH),
      kick: this.isPressed(GameButton.KICK) || !!(gp & InputBit.KICK),
      confirm: this.isPressed(GameButton.CONFIRM) || !!(gp & InputBit.CONFIRM),
      back: this.isPressed(GameButton.BACK) || !!(gp & InputBit.BACK),
      debug: this.isPressed(GameButton.DEBUG) || !!(gp & InputBit.DEBUG),
    };
    const cleaned = this.applySOCD(raw);
    let state = 0;
    if (cleaned.up) state |= InputBit.UP;
    if (cleaned.down) state |= InputBit.DOWN;
    if (cleaned.left) state |= InputBit.LEFT;
    if (cleaned.right) state |= InputBit.RIGHT;
    if (cleaned.lightSlash) state |= InputBit.LIGHT_SLASH;
    if (cleaned.mediumSlash) state |= InputBit.MEDIUM_SLASH;
    if (cleaned.heavySlash) state |= InputBit.HEAVY_SLASH;
    if (cleaned.kick) state |= InputBit.KICK;
    if (cleaned.confirm) state |= InputBit.CONFIRM;
    if (cleaned.back) state |= InputBit.BACK;
    if (cleaned.debug) state |= InputBit.DEBUG;
    return state;
  }

  destroy(): void {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
  }

  private isPressed(button: GameButton): boolean {
    return !!this.keys.get(this.bindings[button]);
  }

  private pollGamepad(): InputState {
    let state = 0;
    if (typeof navigator === 'undefined' || !navigator.getGamepads) {
      return state;
    }
    const gamepads = navigator.getGamepads();

    if (this.gamepadIndex !== undefined) {
      const gp = gamepads[this.gamepadIndex];
      if (gp) {
        state = this.readGamepad(gp);
      }
      return state;
    }

    for (const gp of gamepads) {
      if (!gp) continue;
      state |= this.readGamepad(gp);
    }
    return state;
  }

  private readGamepad(gp: Gamepad): InputState {
    let state = 0;
    const x = gp.axes[0] ?? 0;
    const y = gp.axes[1] ?? 0;
    if (y < -0.5) state |= InputBit.UP;
    if (y > 0.5) state |= InputBit.DOWN;
    if (x < -0.5) state |= InputBit.LEFT;
    if (x > 0.5) state |= InputBit.RIGHT;
    if (gp.buttons[0]?.pressed) state |= InputBit.LIGHT_SLASH | InputBit.CONFIRM;
    if (gp.buttons[1]?.pressed) state |= InputBit.MEDIUM_SLASH;
    if (gp.buttons[2]?.pressed) state |= InputBit.HEAVY_SLASH;
    if (gp.buttons[3]?.pressed) state |= InputBit.KICK;
    return state;
  }

  private applySOCD(
    raw: Record<GameButton, boolean>,
  ): Record<GameButton, boolean> {
    const cleaned = { ...raw };
    if (raw.left && raw.right) {
      const leftTime = this.lastPressed.get(this.bindings[GameButton.LEFT]) ?? 0;
      const rightTime =
        this.lastPressed.get(this.bindings[GameButton.RIGHT]) ?? 0;
      cleaned.left = leftTime > rightTime;
      cleaned.right = rightTime > leftTime;
    }
    if (raw.up && raw.down) {
      const upTime = this.lastPressed.get(this.bindings[GameButton.UP]) ?? 0;
      const downTime = this.lastPressed.get(this.bindings[GameButton.DOWN]) ?? 0;
      cleaned.up = upTime > downTime;
      cleaned.down = downTime > upTime;
    }
    return cleaned;
  }
}
