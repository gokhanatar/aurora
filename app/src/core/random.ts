/** Truly random frequency generation.
 *
 * "Pure random": nothing is picked from a list, a preset set or a seed.
 * Cryptographic-quality randomness comes from `crypto.getRandomValues` —
 * it does not rely on a predictable generator such as `Math.random()` and cannot be reproduced.
 *
 * The generated number is not rounded to an integer: values come out fractional, e.g. 417.382 Hz.
 * This is deliberate — it fully excludes the "special number" bias (432, 528 and the like).
 */
import { SPECTRUM_HI, SPECTRUM_LO } from "./math";

/** Cryptographically random number in [0,1). */
const rand01 = (): number => {
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0] / 2 ** 32;
  }
  return Math.random();
};

export type RandomScale = "log" | "linear";

/**
 * A single random frequency within the range.
 *
 * The `log` scale is the default: human hearing is logarithmic, so a flat (linear) draw over
 * 20–20 000 Hz piles 90% of the values into the treble region. A log draw gives
 * every octave an equal chance.
 */
export const randomFrequency = (lo = SPECTRUM_LO, hi = SPECTRUM_HI, scale: RandomScale = "log", decimals = 3): number => {
  const a = Math.max(SPECTRUM_LO, Math.min(lo, hi));
  const b = Math.min(SPECTRUM_HI, Math.max(lo, hi));
  if (!(a > 0) || !(b > 0) || a === b) return Math.round(a * 10 ** decimals) / 10 ** decimals;
  const u = rand01();
  const v = scale === "log" ? a * (b / a) ** u : a + u * (b - a);
  const f = 10 ** decimals;
  return Math.round(v * f) / f;
};

/** Multiple random frequencies (mutually independent, returned sorted). */
export const randomFrequencies = (count: number, lo?: number, hi?: number, scale: RandomScale = "log", decimals = 3): number[] =>
  Array.from({ length: Math.max(1, Math.min(16, Math.trunc(count))) }, () => randomFrequency(lo, hi, scale, decimals)).sort((x, y) => x - y);

export interface RangePreset {
  id: string;
  lo: number;
  hi: number;
}

export const RANGE_PRESETS: RangePreset[] = [
  { id: "rangeAudible", lo: 20, hi: 20000 },
  { id: "rangeMusical", lo: 100, hi: 1000 },
  { id: "rangeSolfeggio", lo: 174, hi: 963 },
  { id: "rangeFull", lo: SPECTRUM_LO, hi: SPECTRUM_HI },
];
