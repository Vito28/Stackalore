import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  GD_ITERATIONS,
  GD_RATES,
  GD_RATE_VALUES,
  GD_START_W,
  GD_X,
  GD_Y,
  gdBestW,
  gdGradient,
  gdLoss,
  gdPseudocode,
  gdSteps,
} from './penurunan-gradien.ts';

/** The lesson's Python loop, written plainly: the weights after each update. */
function reference(laju: number): number[] {
  const n = GD_X.length;
  let w = GD_START_W;
  const visited = [w];
  for (let i = 0; i < GD_ITERATIONS; i++) {
    let gradient = 0;
    for (let j = 0; j < n; j++) gradient += (2 * GD_X[j] * (w * GD_X[j] - GD_Y[j])) / n;
    w -= laju * gradient;
    visited.push(w);
  }
  return visited;
}

describe('gdLoss and gdGradient', () => {
  it('match the hand calculation at w = 0', () => {
    // Mean of y² = (144 + 361 + 961 + 1764 + 2304) / 5.
    assert.ok(Math.abs(gdLoss(0) - 1106.8) < 1e-9);
    // Mean of −2xy = −2 × 551 / 5.
    assert.ok(Math.abs(gdGradient(0) + 220.4) < 1e-9);
  });

  it('has its minimum where the gradient is zero', () => {
    const best = gdBestW();
    assert.ok(Math.abs(gdGradient(best)) < 1e-9);
    assert.ok(gdLoss(best) < gdLoss(best + 0.1));
    assert.ok(gdLoss(best) < gdLoss(best - 0.1));
  });
});

describe('gdSteps', () => {
  for (const rate of GD_RATES) {
    it(`visits the same weights as the plain loop for laju ${rate}`, () => {
      const expected = reference(GD_RATE_VALUES[rate]);
      const last = gdSteps(rate).at(-1)!;
      const visited = last.state.path.map((point) => point.w);
      assert.ok(visited.length > 1);
      // Same updates, summed in a different order, so allow rounding noise.
      visited.forEach((w, i) => assert.ok(Math.abs(w - expected[i]) < 1e-9, `w ke-${i}: ${w} vs ${expected[i]}`));
    });
  }

  it('converges with the right rate', () => {
    const last = gdSteps('pas').at(-1)!;
    assert.equal(last.state.phase, 'selesai');
    assert.ok(Math.abs(last.state.w - gdBestW()) < 0.01);
    assert.equal(last.highlights.titik, 'selesai');
  });

  it('is still far away with a small rate', () => {
    const last = gdSteps('kecil').at(-1)!;
    assert.equal(last.state.phase, 'selesai');
    assert.ok(Math.abs(last.state.w - gdBestW()) > 1);
    // Loss still goes down every update.
    const losses = last.state.path.map((point) => point.loss);
    for (let i = 1; i < losses.length; i++) assert.ok(losses[i] < losses[i - 1]);
  });

  it('stops with an error when the rate is too large', () => {
    const steps = gdSteps('besar');
    const last = steps.at(-1)!;
    assert.equal(last.state.phase, 'meledak');
    assert.equal(last.status, 'error');
    assert.ok(last.state.iteration < GD_ITERATIONS);
  });

  it('has a gradient step and an update step for every iteration', () => {
    const steps = gdSteps('pas');
    // start + 2 per iteration + end
    assert.equal(steps.length, 1 + 2 * GD_ITERATIONS + 1);
    const ids = new Set(gdPseudocode.map((line) => line.id));
    for (const step of steps) for (const line of step.lines) assert.ok(ids.has(line), line);
  });
});
