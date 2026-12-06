'use client';

import { useId, useMemo, useState } from 'react';
import {
  GD_RATES,
  GD_RATE_VALUES,
  GD_W_RANGE,
  GD_X,
  GD_Y,
  fmt,
  gdBestW,
  gdLoss,
  gdPseudocode,
  gdSteps,
  type GdRate,
  type GdStep,
} from '@/lib/visualisasi/penurunan-gradien';
import type { Role } from '@/lib/visualisasi/types';
import { ChoicePicker, type Choice } from './choice-picker';
import { InfoBox, ResultValue, reportPropError } from './tree-editor';
import { Visualizer, type LegendItem } from './visualizer';

interface VisualisasiPenurunanGradienProps {
  /** Starting learning rate: `kecil` (0.005), `pas` (0.03, default) or `besar` (0.1). */
  laju?: GdRate;
  judul?: string;
}

const legend: LegendItem[] = [
  { role: 'aktif', label: 'w dan garis tebakan sekarang' },
  { role: 'khusus', label: 'kemiringan (gradien)' },
  { role: 'selesai', label: 'w terbaik' },
  { role: 'error', label: 'loss membesar' },
];

const rateChoices: Choice<GdRate>[] = GD_RATES.map((rate) => ({ value: rate, label: `${rate} (${GD_RATE_VALUES[rate]})` }));

/** React ids may contain characters that break `url(#…)`, so keep only safe ones. */
function useClipId() {
  return `gd-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

const strong = (role: Role | undefined) => (role ? `var(--viz-${role})` : 'currentColor');

// Both panels share one drawing size; the SVG scales to the container width.
const W = 300;
const H = 210;
const PAD = { left: 38, right: 10, top: 12, bottom: 30 };
const plotW = W - PAD.left - PAD.right;
const plotH = H - PAD.top - PAD.bottom;

function scale(min: number, max: number, from: number, to: number) {
  return (value: number) => from + ((value - min) / (max - min)) * (to - from);
}

const dataX = scale(0, 6, PAD.left, PAD.left + plotW);
const dataY = scale(0, 60, PAD.top + plotH, PAD.top);

const MAX_LOSS = 2500;
const lossX = scale(GD_W_RANGE.min, GD_W_RANGE.max, PAD.left, PAD.left + plotW);
const lossY = scale(0, MAX_LOSS, PAD.top + plotH, PAD.top);
const clampW = (v: number) => Math.max(GD_W_RANGE.min, Math.min(GD_W_RANGE.max, v));
const clampL = (v: number) => Math.min(MAX_LOSS, v);

/** The loss curve never changes, so its points are computed once. */
const LOSS_CURVE = Array.from({ length: 61 }, (_, i) => {
  const w = GD_W_RANGE.min + (i / 60) * (GD_W_RANGE.max - GD_W_RANGE.min);
  return `${lossX(w).toFixed(1)},${lossY(clampL(gdLoss(w))).toFixed(1)}`;
}).join(' ');

function Axes({ xTicks, yTicks, sx, sy, xLabel, yLabel }: {
  xTicks: number[];
  yTicks: number[];
  sx: (v: number) => number;
  sy: (v: number) => number;
  xLabel: string;
  yLabel: string;
}) {
  return (
    <g className="text-fd-muted-foreground" fontSize={10}>
      <line x1={PAD.left} y1={PAD.top + plotH} x2={PAD.left + plotW} y2={PAD.top + plotH} stroke="currentColor" strokeOpacity={0.5} />
      <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={PAD.top + plotH} stroke="currentColor" strokeOpacity={0.5} />
      {xTicks.map((t) => (
        <text key={`x${t}`} x={sx(t)} y={PAD.top + plotH + 13} textAnchor="middle" fill="currentColor">
          {t}
        </text>
      ))}
      {yTicks.map((t) => (
        <text key={`y${t}`} x={PAD.left - 5} y={sy(t) + 3} textAnchor="end" fill="currentColor">
          {t}
        </text>
      ))}
      <text x={PAD.left + plotW / 2} y={H - 3} textAnchor="middle" fill="currentColor">
        {xLabel}
      </text>
      <text x={10} y={PAD.top + plotH / 2} textAnchor="middle" fill="currentColor" transform={`rotate(-90 10 ${PAD.top + plotH / 2})`}>
        {yLabel}
      </text>
    </g>
  );
}

/** Data points, the current line `tebakan = w × x`, and each point's error as a dashed segment. */
function DataPanel({ step }: { step: GdStep }) {
  const { w } = step.state;
  const clipId = useClipId();
  const sx = dataX;
  const sy = dataY;
  const clampY = (v: number) => Math.max(-5, Math.min(65, v));
  const lineRole = step.highlights.garis;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Lima titik data dan garis tebakan dengan w = ${fmt(w)}.`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={PAD.left} y={PAD.top} width={plotW} height={plotH} />
        </clipPath>
      </defs>
      <Axes xTicks={[0, 1, 2, 3, 4, 5, 6]} yTicks={[0, 20, 40, 60]} sx={sx} sy={sy} xLabel="x (jam belajar)" yLabel="y (poin)" />
      <g clipPath={`url(#${clipId})`}>
        {GD_X.map((x, i) => (
          <line
            key={`r${x}`}
            x1={sx(x)}
            y1={sy(GD_Y[i])}
            x2={sx(x)}
            y2={sy(clampY(w * x))}
            stroke="var(--viz-dibuang)"
            strokeDasharray="3 3"
          />
        ))}
        <line x1={sx(0)} y1={sy(0)} x2={sx(6)} y2={sy(clampY(w * 6))} stroke={strong(lineRole)} strokeWidth={2.5} />
      </g>
      {GD_X.map((x, i) => (
        <circle key={`p${x}`} cx={sx(x)} cy={sy(GD_Y[i])} r={4} className="fill-fd-foreground" />
      ))}
    </svg>
  );
}

/** Loss as a function of `w`, the path taken so far, the current point and its tangent. */
function LossPanel({ step }: { step: GdStep }) {
  const { w, loss, gradient, path } = step.state;
  const clipId = useClipId();
  const sx = lossX;
  const sy = lossY;

  const best = gdBestW();
  const pointRole = step.highlights.titik ?? 'aktif';
  // Tangent drawn across ±2 units of w around the current point.
  const tangent = gradient !== null && step.highlights.singgung ? { from: w - 2, to: w + 2 } : null;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Kurva loss terhadap w. Sekarang w = ${fmt(w)}, loss = ${fmt(loss)}.`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={PAD.left} y={PAD.top} width={plotW} height={plotH} />
        </clipPath>
      </defs>
      <Axes xTicks={[-5, 0, 5, 10, 15, 20, 25]} yTicks={[0, 1000, 2000]} sx={sx} sy={sy} xLabel="w" yLabel="loss (MSE)" />
      <g clipPath={`url(#${clipId})`}>
        <polyline points={LOSS_CURVE} fill="none" className="stroke-fd-muted-foreground" strokeWidth={1.5} />
        {step.highlights.terbaik ? (
          <line x1={sx(best)} y1={PAD.top} x2={sx(best)} y2={PAD.top + plotH} stroke="var(--viz-selesai)" strokeDasharray="4 3" />
        ) : null}
        {tangent ? (
          <line
            x1={sx(tangent.from)}
            y1={sy(loss + gradient! * (tangent.from - w))}
            x2={sx(tangent.to)}
            y2={sy(loss + gradient! * (tangent.to - w))}
            stroke="var(--viz-khusus)"
            strokeWidth={2.5}
          />
        ) : null}
        <polyline
          points={path.map((p) => `${sx(clampW(p.w)).toFixed(1)},${sy(clampL(p.loss)).toFixed(1)}`).join(' ')}
          fill="none"
          stroke="var(--viz-dibuang)"
          strokeDasharray="2 3"
        />
        {path.slice(0, -1).map((p, i) => (
          <circle key={i} cx={sx(clampW(p.w))} cy={sy(clampL(p.loss))} r={2.5} fill="var(--viz-dibuang)" />
        ))}
      </g>
      <circle cx={sx(clampW(w))} cy={sy(clampL(loss))} r={6} fill={strong(pointRole)} />
    </svg>
  );
}

function GdView({ step, index }: { step: GdStep; index: number }) {
  const { w, loss, gradient, laju, iteration } = step.state;
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <figure className="min-w-0">
          <figcaption className="text-xs text-fd-muted-foreground">Data dan garis tebakan</figcaption>
          <DataPanel step={step} />
        </figure>
        <figure className="min-w-0">
          <figcaption className="text-xs text-fd-muted-foreground">Loss untuk setiap nilai w</figcaption>
          <LossPanel step={step} />
        </figure>
      </div>
      <div className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-sm tabular-nums">
        <InfoBox title="Iterasi">{iteration}</InfoBox>
        <InfoBox title="Laju belajar">{laju}</InfoBox>
        <InfoBox title="w">{fmt(w)}</InfoBox>
        <InfoBox title="Loss">{fmt(loss)}</InfoBox>
        <InfoBox title="Gradien">{gradient === null ? '—' : fmt(gradient)}</InfoBox>
        <InfoBox title="Hasil">
          <ResultValue result={step.result} stepKey={String(index)} error={step.status === 'error'} />
        </InfoBox>
      </div>
    </div>
  );
}

function startingRate(laju: string | undefined): GdRate {
  if (laju === undefined) return 'pas';
  if ((GD_RATES as readonly string[]).includes(laju)) return laju as GdRate;
  reportPropError('VisualisasiPenurunanGradien', 'laju', `Pilihan: ${GD_RATES.join(', ')}.`);
  return 'pas';
}

/**
 * Gradient descent on `tebakan = w × x`: the line on the data and the point on
 * the loss curve move together, step by step. MDX: `<VisualisasiPenurunanGradien />`.
 */
export function VisualisasiPenurunanGradien({ laju, judul = 'Visualisasi penurunan gradien' }: VisualisasiPenurunanGradienProps) {
  const [rate, setRate] = useState<GdRate>(() => startingRate(laju));
  const steps = useMemo(() => gdSteps(rate), [rate]);

  return (
    <Visualizer
      title={judul}
      steps={steps}
      pseudocode={gdPseudocode}
      legend={legend}
      renderHeader={() => <ChoicePicker label="Laju belajar" choices={rateChoices} value={rate} onChange={setRate} />}
      render={(step, index) => <GdView step={step} index={index} />}
    />
  );
}
