import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { GameLoop } from '../../src/GameLoop';
import { CONFIG } from '../../src/config';

describe('GameLoop', () => {
  let rafCallbacks: Map<number, FrameRequestCallback>;
  let activeRafIds: Set<number>;
  let nextRafId: number;
  let originalRequestAnimationFrame: typeof requestAnimationFrame;
  let originalCancelAnimationFrame: typeof cancelAnimationFrame;

  beforeEach(() => {
    rafCallbacks = new Map();
    activeRafIds = new Set();
    nextRafId = 1;
    originalRequestAnimationFrame = globalThis.requestAnimationFrame;
    originalCancelAnimationFrame = globalThis.cancelAnimationFrame;

    globalThis.requestAnimationFrame = vi.fn((callback: FrameRequestCallback) => {
      const id = nextRafId++;
      rafCallbacks.set(id, callback);
      activeRafIds.add(id);
      return id;
    });

    globalThis.cancelAnimationFrame = vi.fn((id: number) => {
      activeRafIds.delete(id);
      rafCallbacks.delete(id);
    });
  });

  afterEach(() => {
    globalThis.requestAnimationFrame = originalRequestAnimationFrame;
    globalThis.cancelAnimationFrame = originalCancelAnimationFrame;
  });

  const advanceFrame = (time: number): void => {
    const id = Array.from(activeRafIds)[0];
    if (id === undefined) {
      throw new Error('No pending animation frame');
    }
    const callback = rafCallbacks.get(id);
    if (callback) {
      activeRafIds.delete(id);
      rafCallbacks.delete(id);
      callback(time);
    }
  };

  it('returns fixed fps and frame time', () => {
    const loop = new GameLoop();

    expect(loop.getFps()).toBe(CONFIG.FPS);
    expect(loop.getFrameTime()).toBe(CONFIG.FRAME_TIME);
  });

  it('calls update with fixed timestep', () => {
    const loop = new GameLoop();
    const update = vi.fn();
    const render = vi.fn();
    loop.start(update, render);

    advanceFrame(0);
    advanceFrame(1000 / 60);
    loop.stop();

    expect(update).toHaveBeenCalled();
    expect(update.mock.calls[0][0]).toBeCloseTo(1000 / 60, 5);
  });

  it('stop() prevents further update/render calls', () => {
    const loop = new GameLoop();
    const update = vi.fn();
    const render = vi.fn();
    loop.start(update, render);

    advanceFrame(0);
    loop.stop();

    expect(update).not.toHaveBeenCalled();
    expect(render).toHaveBeenCalledTimes(1);

    expect(() => advanceFrame(1000)).toThrow('No pending animation frame');
    expect(update).not.toHaveBeenCalled();
    expect(render).toHaveBeenCalledTimes(1);
  });

  it('clamps maxDelta so update is called a bounded number of times', () => {
    const loop = new GameLoop();
    const update = vi.fn();
    const render = vi.fn();
    loop.start(update, render);

    advanceFrame(0);
    expect(update).not.toHaveBeenCalled();

    advanceFrame(1000);
    loop.stop();

    const maxUpdates = Math.ceil(loop.getFrameTime() * 3 / loop.getFrameTime());
    expect(update.mock.calls.length).toBeLessThanOrEqual(maxUpdates);
    expect(update.mock.calls.length).toBeGreaterThan(0);
    expect(update.mock.calls.every((call) => call[0] === loop.getFrameTime())).toBe(true);
  });

  it('multiple start() calls do not leak rAF handles', () => {
    const loop = new GameLoop();
    const update = vi.fn();
    const render = vi.fn();

    loop.start(update, render);
    expect(activeRafIds.size).toBe(1);

    loop.start(update, render);
    expect(activeRafIds.size).toBe(1);

    loop.stop();
    expect(activeRafIds.size).toBe(0);
  });
});
