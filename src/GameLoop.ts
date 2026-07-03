import { CONFIG } from './config';

export class GameLoop {
  private rafId: number | null = null;
  private lastTime: number | null = null;
  private accumulator = 0;
  private readonly fps = CONFIG.FPS;
  private readonly frameTime = CONFIG.FRAME_TIME;
  private readonly maxDelta = this.frameTime * 3;

  start(update: (dt: number) => void, render: (interpolation: number) => void): void {
    if (this.rafId !== null) {
      return;
    }

    const tick = (now: number) => {
      if (this.lastTime === null) {
        this.lastTime = now;
      }
      const delta = Math.max(0, Math.min(now - this.lastTime, this.maxDelta));
      this.lastTime = now;
      this.accumulator += delta;
      while (this.accumulator >= this.frameTime) {
        update(this.frameTime);
        this.accumulator -= this.frameTime;
      }
      render(this.accumulator / this.frameTime);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.lastTime = null;
    this.accumulator = 0;
  }

  getFps(): number {
    return this.fps;
  }

  getFrameTime(): number {
    return this.frameTime;
  }
}
