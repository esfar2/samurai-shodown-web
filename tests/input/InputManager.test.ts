import { describe, it, expect, afterEach, vi } from 'vitest';
import { InputManager } from '../../src/InputManager';
import { InputBit, isInputPressed } from '../../src/types/InputTypes';

describe('InputManager', () => {
  let manager: InputManager | undefined;

  afterEach(() => {
    manager?.destroy();
    manager = undefined;
  });

  it('packs keyboard state into bit flags', () => {
    manager = new InputManager();
    manager.handleKeyDown('ArrowRight');
    manager.handleKeyDown('KeyA');
    const state = manager.poll();
    expect(state & InputBit.RIGHT).toBe(InputBit.RIGHT);
    expect(state & InputBit.LIGHT_SLASH).toBe(InputBit.LIGHT_SLASH);
  });

  it('clears bits on keyup', () => {
    manager = new InputManager();
    manager.handleKeyDown('ArrowRight');
    expect(manager.poll() & InputBit.RIGHT).toBe(InputBit.RIGHT);
    manager.handleKeyUp('ArrowRight');
    expect(manager.poll() & InputBit.RIGHT).toBe(0);
  });

  it('applies SOCD cleaning for opposite horizontal directions', () => {
    manager = new InputManager();
    manager.handleKeyDown('ArrowLeft');
    manager.handleKeyDown('ArrowRight');
    const state = manager.poll();
    expect(state & InputBit.LEFT).toBe(0);
    expect(state & InputBit.RIGHT).toBe(InputBit.RIGHT);
  });

  it('applies SOCD cleaning for opposite vertical directions', () => {
    manager = new InputManager();
    manager.handleKeyDown('ArrowUp');
    manager.handleKeyDown('ArrowDown');
    const state = manager.poll();
    expect(state & InputBit.UP).toBe(0);
    expect(state & InputBit.DOWN).toBe(InputBit.DOWN);
  });

  it('does not override last-pressed order on key-repeat', () => {
    manager = new InputManager();
    manager.handleKeyDown('ArrowLeft');
    manager.handleKeyDown('ArrowRight');
    // Simulate a key-repeat event for right; it should not steal last-pressed priority.
    manager.handleKeyDown('ArrowRight');
    const state = manager.poll();
    expect(state & InputBit.LEFT).toBe(0);
    expect(state & InputBit.RIGHT).toBe(InputBit.RIGHT);
  });

  it('maps gamepad axes and buttons to input bits', () => {
    manager = new InputManager();
    const mockGamepad = {
      axes: [0.8, -0.8, 0, 0],
      buttons: [
        { pressed: true },
        { pressed: false },
        { pressed: true },
        { pressed: false },
      ],
    } as unknown as Gamepad;
    vi.stubGlobal('navigator', {
      getGamepads: () => [mockGamepad],
    });
    const state = manager.poll();
    expect(state & InputBit.RIGHT).toBe(InputBit.RIGHT);
    expect(state & InputBit.UP).toBe(InputBit.UP);
    expect(state & InputBit.LIGHT_SLASH).toBe(InputBit.LIGHT_SLASH);
    expect(state & InputBit.HEAVY_SLASH).toBe(InputBit.HEAVY_SLASH);
    expect(state & InputBit.CONFIRM).toBe(InputBit.CONFIRM);
    expect(state & InputBit.DOWN).toBe(0);
    expect(state & InputBit.LEFT).toBe(0);
    vi.unstubAllGlobals();
  });

  it('removes window listeners on destroy', () => {
    manager = new InputManager();
    const removeSpy = vi.spyOn(window, 'removeEventListener');
    manager.destroy();
    expect(removeSpy).toHaveBeenCalledWith('keydown', expect.any(Function));
    expect(removeSpy).toHaveBeenCalledWith('keyup', expect.any(Function));
    removeSpy.mockRestore();
  });

  it('prevents default for gameplay keys', () => {
    manager = new InputManager();
    const event = new KeyboardEvent('keydown', { code: 'ArrowDown', cancelable: true });
    const preventDefaultSpy = vi.spyOn(event, 'preventDefault');
    window.dispatchEvent(event);
    expect(preventDefaultSpy).toHaveBeenCalled();
  });

  it('does not prevent default for non-gameplay keys', () => {
    manager = new InputManager();
    const event = new KeyboardEvent('keydown', { code: 'Space', cancelable: true });
    const preventDefaultSpy = vi.spyOn(event, 'preventDefault');
    window.dispatchEvent(event);
    expect(preventDefaultSpy).not.toHaveBeenCalled();
  });

  it('maps the debug key to the DEBUG bit', () => {
    manager = new InputManager();
    manager.handleKeyDown('Backquote');
    const state = manager.poll();
    expect(state & InputBit.DEBUG).toBe(InputBit.DEBUG);
  });

  it('only reads the assigned gamepad index when provided', () => {
    manager = new InputManager(undefined, 1);
    const p1Gamepad = {
      axes: [0.8, 0, 0, 0],
      buttons: [{ pressed: true }, { pressed: false }, { pressed: false }, { pressed: false }],
    } as unknown as Gamepad;
    const p2Gamepad = {
      axes: [0, -0.8, 0, 0],
      buttons: [{ pressed: false }, { pressed: false }, { pressed: true }, { pressed: false }],
    } as unknown as Gamepad;
    vi.stubGlobal('navigator', {
      getGamepads: () => [p1Gamepad, p2Gamepad],
    });
    const state = manager.poll();
    expect(state & InputBit.UP).toBe(InputBit.UP);
    expect(state & InputBit.HEAVY_SLASH).toBe(InputBit.HEAVY_SLASH);
    expect(state & InputBit.RIGHT).toBe(0);
    expect(state & InputBit.LIGHT_SLASH).toBe(0);
    vi.unstubAllGlobals();
  });
});

describe('isInputPressed', () => {
  it('returns true when the bit is set', () => {
    expect(isInputPressed(InputBit.RIGHT | InputBit.LIGHT_SLASH, InputBit.RIGHT)).toBe(true);
  });

  it('returns false when the bit is not set', () => {
    expect(isInputPressed(InputBit.RIGHT, InputBit.LEFT)).toBe(false);
  });
});
