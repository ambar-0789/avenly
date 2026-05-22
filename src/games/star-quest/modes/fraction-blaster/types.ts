export interface Fraction {
  num: number;
  den: number;
}

export interface Asteroid {
  id: number;
  fraction: Fraction;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  isTargetEquivalent: boolean;
}

export interface BurstEffect {
  id: number;
  x: number;
  y: number;
  color: "cyan" | "rose";
  text?: string;
}
