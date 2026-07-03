import { Container, Graphics } from 'pixi.js';

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: number;
  size: number;
  active: boolean;
  graphics: Graphics;
}

export interface ParticleSpawnOptions {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: number;
  size: number;
}

export class ParticleSystem {
  readonly container: Container;
  private readonly particles: Particle[] = [];
  private readonly pool: Particle[] = [];
  private readonly maxParticles: number;

  constructor(parent: Container, maxParticles = 256) {
    this.maxParticles = maxParticles;
    this.container = new Container();
    parent.addChild(this.container);
  }

  emit(options: ParticleSpawnOptions): void {
    const particle = this.acquire();
    particle.x = options.x;
    particle.y = options.y;
    particle.vx = options.vx;
    particle.vy = options.vy;
    particle.life = options.life;
    particle.maxLife = options.life;
    particle.color = options.color;
    particle.size = options.size;
    particle.active = true;
    particle.graphics.visible = true;
    this.drawParticle(particle);
  }

  emitBurst(
    x: number,
    y: number,
    count: number,
    options: {
      speedMin?: number;
      speedMax?: number;
      lifeMin?: number;
      lifeMax?: number;
      colors?: number[];
      sizeMin?: number;
      sizeMax?: number;
      angleMin?: number;
      angleMax?: number;
      gravity?: number;
    } = {},
  ): void {
    const {
      speedMin = 0.5,
      speedMax = 2.5,
      lifeMin = 10,
      lifeMax = 25,
      colors = [0xffffff],
      sizeMin = 1,
      sizeMax = 3,
      angleMin = 0,
      angleMax = Math.PI * 2,
    } = options;

    for (let i = 0; i < count; i += 1) {
      const angle = angleMin + Math.random() * (angleMax - angleMin);
      const speed = speedMin + Math.random() * (speedMax - speedMin);
      const life = Math.floor(lifeMin + Math.random() * (lifeMax - lifeMin));
      const size = sizeMin + Math.random() * (sizeMax - sizeMin);
      const color = colors[Math.floor(Math.random() * colors.length)];

      this.emit({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life,
        color,
        size,
      });
    }
  }

  update(_dt: number): void {
    for (const particle of this.particles) {
      if (!particle.active) {
        continue;
      }

      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.08; // light gravity
      particle.life -= 1;

      if (particle.life <= 0) {
        this.release(particle);
      } else {
        this.drawParticle(particle);
      }
    }
  }

  get activeCount(): number {
    return this.particles.filter((p) => p.active).length;
  }

  get totalCount(): number {
    return this.particles.length;
  }

  destroy(): void {
    this.container.removeFromParent();
    this.container.destroy({ children: true });
    this.particles.length = 0;
    this.pool.length = 0;
  }

  private acquire(): Particle {
    if (this.pool.length > 0) {
      return this.pool.pop()!;
    }

    if (this.particles.length >= this.maxParticles) {
      // Steal the oldest inactive particle, or if all active, the oldest overall.
      const oldest = this.particles.reduce((a, b) => (a.life < b.life ? a : b));
      return oldest;
    }

    const graphics = new Graphics();
    this.container.addChild(graphics);

    const particle: Particle = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 0,
      color: 0xffffff,
      size: 1,
      active: false,
      graphics,
    };
    this.particles.push(particle);
    return particle;
  }

  private release(particle: Particle): void {
    particle.active = false;
    particle.graphics.visible = false;
    particle.graphics.clear();
    if (!this.pool.includes(particle)) {
      this.pool.push(particle);
    }
  }

  private drawParticle(particle: Particle): void {
    const alpha = particle.life / particle.maxLife;
    const radius = particle.size * alpha;
    particle.graphics.clear();
    particle.graphics.circle(particle.x, particle.y, Math.max(0.5, radius));
    particle.graphics.fill({ color: particle.color, alpha });
  }
}
