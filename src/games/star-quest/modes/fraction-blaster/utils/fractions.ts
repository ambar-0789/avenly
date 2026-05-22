import type { Fraction } from "../types";

const gcd = (a: number, b: number): number => {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
};

export const simplifyFraction = (fraction: Fraction): Fraction => {
  const d = gcd(fraction.num, fraction.den);
  return { num: fraction.num / d, den: fraction.den / d };
};

export const areEquivalentFractions = (a: Fraction, b: Fraction): boolean => {
  return a.num * b.den === b.num * a.den;
};

export const formatFraction = (fraction: Fraction): string => {
  return `${fraction.num}/${fraction.den}`;
};

export const createTargetFraction = (level: number): Fraction => {
  const maxDen = Math.min(14, 5 + level);
  const den = Math.floor(Math.random() * (maxDen - 2 + 1)) + 2;
  const num = Math.floor(Math.random() * (den - 1)) + 1;
  return simplifyFraction({ num, den });
};

export const createEquivalentFraction = (target: Fraction, level: number): Fraction => {
  const scaleMax = Math.min(6, 2 + Math.floor(level / 2));
  const scale = Math.floor(Math.random() * (scaleMax - 2 + 1)) + 2;
  return { num: target.num * scale, den: target.den * scale };
};

export const createDistractorFraction = (target: Fraction, level: number): Fraction => {
  const maxDen = Math.min(16, 6 + level);
  let candidate: Fraction = target;
  let guard = 0;

  while (areEquivalentFractions(candidate, target) && guard < 40) {
    const den = Math.floor(Math.random() * (maxDen - 2 + 1)) + 2;
    const num = Math.floor(Math.random() * (den - 1)) + 1;
    candidate = simplifyFraction({ num, den });
    guard += 1;
  }

  return candidate;
};
