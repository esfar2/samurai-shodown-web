import type { Container } from 'pixi.js';

export class ScreenShake {
  private intensity = 0;
  private decay = 0.9;
  private target: Container | null = null;
  private baseX = 0;
  private baseY = 0;

  bind(target: Container): void {
    this.target = target;
    this.baseX = target.x;
    this.baseY = target.y;
  }

  unbind(): void {
    if (this.target !== null) {
      this.target.x = this.baseX;
      this.target.y = this.baseY;
      this.target = null;
    }
    this.intensity = 0;
  }

  shake(intensity: number, decay = 0.85): void {
    this.intensity = Math.max(this.intensity, intensity);
    this.decay = decay;
  }

  update(_dt: number): void {
    if (this.target === null) {
      return;
    }

    if (this.intensity <= 0.25) {
      this.target.x = this.baseX;
      this.target.y = this.baseY;
      this.intensity = 0;
      return;
    }

    const angle = Math.random() * Math.PI * 2;
    const offset = (Math.random() - 0.5) * 2 * this.intensity;
    this.target.x = this.baseX + Math.cos(angle) * offset;
    this.target.y = this.baseY + Math.sin(angle) * offset;

    this.intensity *= this.decay;
  }

  get currentIntensity(): number {
    return this.intensity;
  }
}
