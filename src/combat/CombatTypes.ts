export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Hitbox extends Box {
  damage: number;
  hitstun: number;
}

export interface AttackDefinition {
  name: string;
  startup: number;
  active: number;
  recovery: number;
  damage: number;
  hitbox: Box;
  hitstun: number;
  activeUntilLanding?: boolean;
  blockableHigh: boolean;
  blockableLow: boolean;
  chipDamageRatio?: number;
  knockdown?: boolean;
  blockstun?: number;
}
