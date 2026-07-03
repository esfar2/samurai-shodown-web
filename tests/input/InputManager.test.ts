import { describe, it, expect } from 'vitest';
import { InputManager } from '../../src/InputManager';
import { InputBit } from '../../src/types/InputTypes';

describe('InputManager', () => {
  it('packs keyboard state into bit flags', () => {
    const manager = new InputManager();
    manager.handleKeyDown('ArrowRight');
    manager.handleKeyDown('KeyA');
    const state = manager.poll();
    expect(state & InputBit.RIGHT).toBe(InputBit.RIGHT);
    expect(state & InputBit.LIGHT_SLASH).toBe(InputBit.LIGHT_SLASH);
  });

  it('applies SOCD cleaning for opposite directions', () => {
    const manager = new InputManager();
    manager.handleKeyDown('ArrowLeft');
    manager.handleKeyDown('ArrowRight');
    const state = manager.poll();
    expect(state & InputBit.LEFT).toBe(0);
    expect(state & InputBit.RIGHT).toBe(InputBit.RIGHT);
  });
});
