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
};

export class InputManager {
  private keys = new Map<string, boolean>();
  private lastPressed = new Map<string, number>();
  private counter = 0;

  constructor(
    private bindings: Record<GameButton, string> = DEFAULT_KEYBOARD_BINDINGS,
  ) {
    window.addEventListener('keydown', (e) => this.handleKeyDown(e.code));
    window.addEventListener('keyup', (e) => this.handleKeyUp(e.code));
  }

  handleKeyDown(code: string): void {
    this.keys.set(code, true);
    this.lastPressed.set(code, ++this.counter);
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
      lightSlash: this.isPressed(GameButton.LIGHT_SLASH) || !!(gp & InputBit.LIGHT_SLASH),
      mediumSlash: this.isPressed(GameButton.MEDIUM_SLASH) || !!(gp & InputBit.MEDIUM_SLASH),
      heavySlash: this.isPressed(GameButton.HEAVY_SLASH) || !!(gp & InputBit.HEAVY_SLASH),
      kick: this.isPressed(GameButton.KICK) || !!(gp & InputBit.KICK),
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
    return state;
  }

  private isPressed(button: GameButton): boolean {
    return !!this.keys.get(this.bindings[button]);
  }

  private pollGamepad(): InputState {
    let state = 0;
    const gamepads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of gamepads) {
      if (!gp) continue;
      const x = gp.axes[0] ?? 0;
      const y = gp.axes[1] ?? 0;
      if (y < -0.5) state |= InputBit.UP;
      if (y > 0.5) state |= InputBit.DOWN;
      if (x < -0.5) state |= InputBit.LEFT;
      if (x > 0.5) state |= InputBit.RIGHT;
      if (gp.buttons[0]?.pressed) state |= InputBit.LIGHT_SLASH;
      if (gp.buttons[1]?.pressed) state |= InputBit.MEDIUM_SLASH;
      if (gp.buttons[2]?.pressed) state |= InputBit.HEAVY_SLASH;
      if (gp.buttons[3]?.pressed) state |= InputBit.KICK;
    }
    return state;
  }

  private applySOCD(raw: Record<string, boolean>): Record<string, boolean> {
    const cleaned = { ...raw };
    if (raw.left && raw.right) {
      const leftTime = this.lastPressed.get(this.bindings[GameButton.LEFT]) ?? 0;
      const rightTime = this.lastPressed.get(this.bindings[GameButton.RIGHT]) ?? 0;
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
