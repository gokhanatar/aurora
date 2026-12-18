/** Power — power/sample-size calculation before an experiment starts (counterpart of engine/aurora/power.py).
 *
 * Why: with n=5, even a large true effect such as d=1.8 is not significant after Bonferroni.
 * An underpowered study does not support a "no effect" conclusion.
 */
import { tCdf } from "./stats";

/** Deterministic normal sample via Box–Muller (seeded). */
const mulberry = (seed: number) => () => {
  let t = (seed += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const normal = (rng: () => number, mean: number) => {
  const u = Math.max(rng(), 1e-12);
  return mean + Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rng());
};

const meanOf = (x: number[]) => x.reduce((a, b) => a + b, 0) / x.length;
const varOf = (x: number[]) => {
  const m = meanOf(x);
  return x.reduce((a, b) => a + (b - m) ** 2, 0) / (x.length - 1);
};

/** Probability of detecting a true effect under Welch t + Bonferroni (simulation). */
export const powerTwoSample = (n: number, effectD: number, comparisons = 1, alpha = 0.05, sims = 600, seed = 0): number => {
  if (n < 2) return 0;
  const rng = mulberry(seed);
  let hits = 0;
  for (let s = 0; s < sims; s++) {
    const a = Array.from({ length: n }, () => normal(rng, effectD));
    const b = Array.from({ length: n }, () => normal(rng, 0));
    const va = varOf(a) / n, vb = varOf(b) / n;
    const t = (meanOf(a) - meanOf(b)) / Math.sqrt(va + vb);
    const df = (va + vb) ** 2 / (va ** 2 / (n - 1) + vb ** 2 / (n - 1));
    const p = 2 * (1 - tCdf(Math.abs(t), df));
    if (Math.min(1, p * Math.max(1, comparisons)) < alpha) hits++;
  }
  return hits / sims;
};

/** Number of trials per condition required for the target power. */
export const requiredN = (effectD: number, comparisons = 1, targetPower = 0.8, alpha = 0.05): number | null => {
  for (let n = 4; n <= 200; n += n < 40 ? 1 : 5) {
    if (powerTwoSample(n, effectD, comparisons, alpha, 400, n) >= targetPower) return n;
  }
  return null;
};

/** Smallest effect detectable with the given n (minimum detectable effect, MDE). */
export const detectableEffect = (n: number, comparisons = 1, targetPower = 0.8, alpha = 0.05): number | null => {
  for (let d = 0.2; d <= 4.0; d += 0.1) {
    if (powerTwoSample(n, d, comparisons, alpha, 400, Math.round(d * 10)) >= targetPower) return Math.round(d * 10) / 10;
  }
  return null;
};

export interface PowerPlan {
  conditions: number;
  comparisons: number;
  nPerCondition: number;
  totalTrials: number;
  totalHours: number;
  detectableD: number | null;
  powerAtTarget: number;
  adequate: boolean;
}

/** Evaluates the power of the design the user chose. */
export const evaluateDesign = (conditions: number, repetitions: number, minutesPerTrial: number, targetD = 0.8): PowerPlan => {
  const comparisons = Math.max(1, conditions - 1);
  const powerAtTarget = powerTwoSample(repetitions, targetD, comparisons, 0.05, 400, 11);
  return {
    conditions,
    comparisons,
    nPerCondition: repetitions,
    totalTrials: conditions * repetitions,
    totalHours: Math.round((conditions * repetitions * minutesPerTrial) / 6) / 10,
    detectableD: detectableEffect(repetitions, comparisons),
    powerAtTarget,
    adequate: powerAtTarget >= 0.8,
  };
};
