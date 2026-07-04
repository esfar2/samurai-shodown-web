import { CONFIG } from '../config';
import type { Character } from '../characters/Character';
import type { Vec2 } from '../types/GameTypes';
import type { Box } from './CombatTypes';

const GRAVITY = 0.5;
const BOUNCE_RESTITION = 0.5;
const GROUND_Y = CONFIG.GROUND_Y;
const LIFE_TIME = 10 * CONFIG.FPS;

export class WeaponProp {
  position: Vec2;
  velocity: Vec2;
  width = 12;
  height = 6;
  owner: Character;
  lifetime = 0;
  private grounded = false;

  constructor(owner: Character, startX: number, startY: number) {
    this.owner = owner;
    this.position = { x: startX, y: startY };
    const away = owner.facing === 'right' ? 1 : -1;
    this.velocity = { x: away * 3, y: -4 };
  }

  update(dt: number): void {
    const frameDelta = dt / CONFIG.FRAME_TIME;
    this.lifetime += frameDelta;

    if (!this.grounded) {
      this.velocity.y += GRAVITY * frameDelta;
    }

    this.position.x += this.velocity.x * frameDelta;
    this.position.y += this.velocity.y * frameDelta;

    if (this.position.y >= GROUND_Y) {
      this.position.y = GROUND_Y;
      if (!this.grounded) {
        this.velocity.y = -this.velocity.y * BOUNCE_RESTITION;
        this.velocity.x *= 0.7;
        if (Math.abs(this.velocity.y) < 1) {
          this.velocity.y = 0;
          this.grounded = true;
        }
      }
    }

    if (this.lifetime >= LIFE_TIME) {
      this.respawnAtOwnerFeet();
    }
  }

  overlaps(character: Character): boolean {
    const box = this.box();
    return (
      box.x < character.hurtbox.x + character.hurtbox.width &&
      box.x + box.width > character.hurtbox.x &&
      box.y < character.hurtbox.y + character.hurtbox.height &&
      box.y + box.height > character.hurtbox.y
    );
  }

  box(): Box {
    return {
      x: this.position.x - this.width / 2,
      y: this.position.y - this.height,
      width: this.width,
      height: this.height,
    };
  }

  private respawnAtOwnerFeet(): void {
    this.position.x = this.owner.position.x;
    this.position.y = this.owner.position.y;
    this.velocity.x = 0;
    this.velocity.y = 0;
    this.grounded = true;
    this.lifetime = 0;
  }
}
