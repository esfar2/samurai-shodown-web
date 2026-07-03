import { describe, it, expect, vi } from 'vitest';
import { GameLoop } from '../../src/GameLoop';

describe('GameLoop', () => {
  it('calls update with fixed timestep', async () => {
    const loop = new GameLoop();
    const update = vi.fn();
    const render = vi.fn();
    loop.start(update, render);

    await new Promise((r) => setTimeout(r, 100));
    loop.stop();

    expect(update).toHaveBeenCalled();
    expect(update.mock.calls[0][0]).toBeCloseTo(1000 / 60, 5);
  });
});
