import type { PseudocodeLine, Step } from './types.ts';

/**
 * Gradient descent for the one-weight model `tebakan = w × x` with mean
 * squared error, from the Penurunan Gradien lesson in the Machine Learning
 * series. Every iteration has two steps: compute the gradient at the current
 * `w`, then move `w` against it. A learning rate that is too large makes `w`
 * jump past the minimum further every time; the steps stop once it leaves
 * the drawn range.
 */

export type GdRate = 'kecil' | 'pas' | 'besar';
export const GD_RATES: readonly GdRate[] = ['kecil', 'pas', 'besar'];

/** Learning rate for each case. With this data the update converges only when laju < 2 / 22 ≈ 0.09. */
export const GD_RATE_VALUES: Record<GdRate, number> = { kecil: 0.005, pas: 0.03, besar: 0.1 };

/** The lesson's data: hours of study (x) and extra points (y). */
export const GD_X: readonly number[] = [1, 2, 3, 4, 5];
export const GD_Y: readonly number[] = [12, 19, 31, 42, 48];

export const GD_START_W = 0;
export const GD_ITERATIONS = 8;
/** Range of `w` drawn in the loss panel. Leaving it counts as diverging. */
export const GD_W_RANGE = { min: -5, max: 25 } as const;

export interface GdPoint {
  w: number;
  loss: number;
}

export interface GdState {
  rate: GdRate;
  laju: number;
  /** Current weight. */
  w: number;
  loss: number;
  /** Gradient at `w`, once this iteration has computed it. */
  gradient: number | null;
  /** Iterations finished so far. */
  iteration: number;
  /** Every `w` visited so far, oldest first, including the current one. */
  path: GdPoint[];
  phase: 'mulai' | 'gradien' | 'perbarui' | 'selesai' | 'meledak';
}

export type GdStep = Step<GdState>;

export const gdPseudocode: PseudocodeLine[] = [
  { id: 'mulai', text: 'w = 0', indent: 0 },
  { id: 'ulang', text: `ulangi ${GD_ITERATIONS} kali:`, indent: 0 },
  { id: 'gradien', text: 'gradien = rata-rata(2 × x × (w × x − y))', indent: 1 },
  { id: 'perbarui', text: 'w = w − laju × gradien', indent: 1 },
];

/** Mean squared error of `tebakan = w × x`. */
export function gdLoss(w: number): number {
  let total = 0;
  for (let i = 0; i < GD_X.length; i++) total += (w * GD_X[i] - GD_Y[i]) ** 2;
  return total / GD_X.length;
}

/** Derivative of `gdLoss` with respect to `w`. */
export function gdGradient(w: number): number {
  let total = 0;
  for (let i = 0; i < GD_X.length; i++) total += 2 * GD_X[i] * (w * GD_X[i] - GD_Y[i]);
  return total / GD_X.length;
}

/** The `w` with the smallest loss: Σxy / Σx². */
export function gdBestW(): number {
  let xy = 0;
  let xx = 0;
  for (let i = 0; i < GD_X.length; i++) {
    xy += GD_X[i] * GD_Y[i];
    xx += GD_X[i] * GD_X[i];
  }
  return xy / xx;
}

/** Two decimals with a dot, as in the lesson's Python output. */
export const fmt = (value: number) => value.toFixed(2);

const inRange = (w: number) => w >= GD_W_RANGE.min && w <= GD_W_RANGE.max;

export function gdSteps(rate: GdRate): GdStep[] {
  const laju = GD_RATE_VALUES[rate];
  const steps: GdStep[] = [];
  let w = GD_START_W;
  const path: GdPoint[] = [{ w, loss: gdLoss(w) }];

  const push = (step: Omit<GdStep, 'state' | 'status'> & { gradient: number | null; phase: GdState['phase']; iteration: number }) => {
    const { gradient, phase, iteration, ...rest } = step;
    steps.push({
      ...rest,
      state: { rate, laju, w, loss: gdLoss(w), gradient, iteration, path: path.map((p) => ({ ...p })), phase },
      status: phase === 'meledak' ? 'error' : 'normal',
    });
  };

  push({
    phase: 'mulai',
    iteration: 0,
    gradient: null,
    highlights: { titik: 'aktif', garis: 'aktif' },
    caption: `Mulai dari \`w = ${fmt(w)}\`: garis datar, semua tebakan 0, sehingga loss-nya besar (\`${fmt(gdLoss(w))}\`). Laju belajar \`${laju}\`.`,
    lines: ['mulai'],
    result: `loss = ${fmt(gdLoss(w))}`,
  });

  for (let iteration = 1; iteration <= GD_ITERATIONS; iteration++) {
    const gradient = gdGradient(w);
    const direction = gradient < 0 ? 'negatif: menaikkan `w` menurunkan loss, jadi `w` harus naik' : 'positif: menaikkan `w` menaikkan loss, jadi `w` harus turun';
    push({
      phase: 'gradien',
      iteration: iteration - 1,
      gradient,
      highlights: { titik: 'aktif', garis: 'aktif', singgung: 'khusus' },
      caption: `Iterasi ${iteration}: gradien di \`w = ${fmt(w)}\` adalah \`${fmt(gradient)}\`. Tandanya ${direction}.`,
      lines: ['ulang', 'gradien'],
      result: `gradien = ${fmt(gradient)}`,
    });

    const before = w;
    w = w - laju * gradient;
    path.push({ w, loss: gdLoss(w) });

    if (!inRange(w)) {
      push({
        phase: 'meledak',
        iteration,
        gradient,
        highlights: { titik: 'error', garis: 'error' },
        caption: `\`w = ${fmt(before)} − ${laju} × ${fmt(gradient)} = ${fmt(w)}\`. Langkahnya terlalu jauh: \`w\` melompati titik terendah dan makin menjauh, sehingga loss terus membesar. Laju belajar ini terlalu besar.`,
        lines: ['perbarui'],
        result: `loss = ${fmt(gdLoss(w))}`,
      });
      return steps;
    }

    const lossChange = gdLoss(w) - gdLoss(before);
    push({
      phase: 'perbarui',
      iteration,
      gradient,
      highlights: { titik: lossChange <= 0 ? 'aktif' : 'error', garis: 'aktif' },
      caption: `\`w = ${fmt(before)} − ${laju} × ${fmt(gradient)} = ${fmt(w)}\`. Loss ${lossChange <= 0 ? 'turun' : 'naik'} menjadi \`${fmt(gdLoss(w))}\`.`,
      lines: ['perbarui'],
      result: `loss = ${fmt(gdLoss(w))}`,
    });
  }

  const best = gdBestW();
  const close = Math.abs(w - best) < 0.1;
  push({
    phase: 'selesai',
    iteration: GD_ITERATIONS,
    gradient: null,
    highlights: { titik: close ? 'selesai' : 'aktif', garis: close ? 'selesai' : 'aktif', terbaik: 'selesai' },
    caption: close
      ? `Selesai: \`w = ${fmt(w)}\`, sudah sangat dekat dengan \`w\` terbaik (\`${fmt(best)}\`). Garisnya kini mengikuti titik data.`
      : `Selesai ${GD_ITERATIONS} iterasi, tetapi \`w = ${fmt(w)}\` masih jauh dari \`w\` terbaik (\`${fmt(best)}\`). Laju belajar ini terlalu kecil: arahnya benar, langkahnya terlalu pendek.`,
    lines: [],
    result: `w = ${fmt(w)}`,
  });
  return steps;
}
