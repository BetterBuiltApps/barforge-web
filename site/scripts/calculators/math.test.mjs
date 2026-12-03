// Tests for src/calculators/math.js. Run: npm run test:calculators --prefix site
// The pinned values are the app's own (../barforge/shared/ios/Tests/CalculatorTests.swift),
// so a drift between the site and the app fails here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  sinclairCoefficient, sinclairTotal, oneRepMax, platesPerSide, classifyRatio, RATIOS,
  snatchPercentOfCJ, percentageChart, formatNumber, plateText,
  splitTotal, percentOfMax, repsAtPercent, equivalentTotal, bodyweightMultiple, weightForReps, trainingMax, averageIntensity, sinclairAtClasses, backOffSets, warmUpRamp, weightClassFor, barbellTotal, trainingVolume, robiPoints, totalForSinclair, prilepinZone, prilepinSchemes, attemptLadder, convertWeight,
} from '../../src/calculators/math.js';

const near = (a, b, eps) => assert.ok(Math.abs(a - b) < eps, `${a} is not within ${eps} of ${b}`);

test('Sinclair matches the app at its pinned bodyweights', () => {
  near(sinclairCoefficient('men', 73), 1.34800639, 1e-7);
  near(sinclairCoefficient('women', 63), 1.31271417, 1e-7);
  assert.equal(sinclairCoefficient('men', 200), 1);
});

test('the worked example on the Sinclair page', () => {
  assert.equal(sinclairTotal('men', 81, 300).toFixed(1), '380.7');
  assert.equal(sinclairCoefficient('men', 81).toFixed(4), '1.2691');
});

test('1RM formulas match the app at 100 kg for 5', () => {
  near(oneRepMax(100, 5, 'epley'), 116.6667, 0.01);
  near(oneRepMax(100, 5, 'brzycki'), 112.5, 0.01);
  near(oneRepMax(100, 5, 'lombardi'), 117.46, 0.01);
  near(oneRepMax(100, 5, 'oconnor'), 112.5, 0.01);
  assert.equal(oneRepMax(100, 1, 'brzycki'), 100);
});

test('plates: 100 kg on a 20 kg bar is 25 + 15 a side, as in the app', () => {
  assert.deepEqual(platesPerSide(100, 20).plates, [25, 15]);
  assert.deepEqual(platesPerSide(103, 15).plates, [25, 15, 2.5, 1.5]);
  assert.equal(platesPerSide(103, 15).loaded, 103);
});

test('plates never go over the target and never block an exact split', () => {
  // 81 kg on 20: 30.5 a side, 25 + 5 + 0.5.
  assert.deepEqual(platesPerSide(81, 20).plates, [25, 5, 0.5]);
  // 80.7 cannot be loaded; the nearest below is 80.
  assert.equal(platesPerSide(80.7, 20).loaded, 80);
  assert.equal(platesPerSide(15, 20), null);
  assert.deepEqual(platesPerSide(20, 20).plates, []);
  assert.deepEqual(platesPerSide(225, 45, 'lb').plates, [45, 45]);
  assert.deepEqual(platesPerSide(300, 20).plates, [25, 25, 25, 25, 25, 15]);
});

test('ratio classification uses the app ranges and caution band', () => {
  const cj = RATIOS.find((r) => r.id === 'cj_snatch');
  assert.equal(classifyRatio(cj, 1.25).status, 'ideal');
  assert.deepEqual(classifyRatio(cj, 1.31), { status: 'caution', side: 'high' });
  assert.deepEqual(classifyRatio(cj, 1.4), { status: 'off', side: 'high' });
  assert.deepEqual(classifyRatio(cj, 1.1), { status: 'off', side: 'low' });
  near(snatchPercentOfCJ(100, 125), 80, 1e-9);
});

test('percentage chart rows', () => {
  const rows = percentageChart(100);
  assert.equal(rows.find((r) => r.pct === 80).loaded, 80);
  assert.equal(rows.find((r) => r.pct === 105).loaded, 105);
});

test('formatting', () => {
  assert.equal(formatNumber(86.5), '86.5');
  assert.equal(formatNumber(80), '80');
  assert.equal(plateText([25, 2.5]), '25 + 2.5');
  assert.equal(plateText([]), 'no plates');
});

test('Robi matches the app and the IWF calculator: half the record is 100, the record is 1000', () => {
  assert.equal(Math.round(robiPoints(227, 365)), 206);
  assert.equal(Math.round(robiPoints(365, 365)), 1000);
  near(robiPoints(320, 400), 476.5099, 1e-4);
  near(robiPoints(200, 400), 100, 1e-6);
  assert.equal(robiPoints(0, 365), 0);
});

test('Sinclair target is the inverse of the Sinclair total', () => {
  const need = totalForSinclair('men', 81, 400);
  near(sinclairTotal('men', 81, need), 400, 1e-9);
  assert.equal(Math.ceil(need), 316);
});

test('Prilepin zones match the app rows', () => {
  assert.deepEqual(prilepinZone(80).reps, [2, 4]);
  assert.equal(prilepinZone(100).optimal, 7);
  assert.equal(prilepinZone(85).low, 85);
  assert.equal(prilepinZone(50), null);
  assert.deepEqual(prilepinSchemes(prilepinZone(80)).find((r) => r.reps === 3), { reps: 3, sets: 6, total: 18 });
});

test('attempts: 95 percent opener, whole kg, each at least 1 kg higher', () => {
  assert.deepEqual(attemptLadder(100), [95, 98, 101]);
  assert.deepEqual(attemptLadder(125), [119, 123, 126]);
  const small = attemptLadder(20);
  assert.ok(small[1] > small[0] && small[2] > small[1]);
  assert.equal(attemptLadder(0), null);
});

test('kg to lb conversion and the loadable weight never going over', () => {
  const c = convertWeight(100, 'kg');
  near(c.exact, 220.462, 0.001);
  assert.equal(c.load.loaded, 220);
  assert.ok(c.load.loaded <= c.exact);
  near(convertWeight(225, 'lb').exact, 102.058, 0.001);
});

test('warm-up ramp follows the app ladders and never passes the work', () => {
  const sn = warmUpRamp(100, 20, 'kg', 'snatch').rows;
  assert.deepEqual(sn.map((r) => r.weight), [20, 50, 70, 85, 92]);
  assert.deepEqual(sn.map((r) => r.sets), [1, 2, 1, 1, 1]);
  assert.deepEqual(warmUpRamp(100, 20, 'kg', 'cj').rows.map((r) => r.weight), [20, 50, 70, 85]);
  assert.deepEqual(warmUpRamp(100, 20, 'kg', 'strength').rows.map((r) => r.weight), [20, 60, 80]);
  assert.ok(warmUpRamp(133, 20, 'kg', 'snatch').rows.every((r) => r.weight <= 133));
  assert.equal(warmUpRamp(20, 20, 'kg', 'snatch'), null);
});

test('weight class: at or under the limit, plus class above the top', () => {
  assert.equal(weightClassFor('men', 79).label, '79 kg');
  assert.equal(weightClassFor('men', 79.1).label, '88 kg');
  assert.equal(weightClassFor('men', 81).lower, 79);
  assert.equal(weightClassFor('men', 120).label, '+110 kg');
  assert.equal(weightClassFor('women', 48).label, '48 kg');
  assert.equal(weightClassFor('women', 90).label, '+86 kg');
  assert.equal(weightClassFor('men', 0), null);
});

test('barbell total and training volume', () => {
  assert.equal(barbellTotal(20, { 25: 2, 10: 1 }).total, 140);
  assert.equal(barbellTotal(20, {}).total, 20);
  assert.equal(barbellTotal(45, { 45: 2 }).total, 225);
  const v = trainingVolume(5, 3, 80, 100);
  assert.equal(v.volume, 1200);
  assert.equal(v.reps, 15);
  assert.equal(v.intensity, 80);
});

test('total split uses the middle of the app ratio range', () => {
  const r = splitTotal(300);
  assert.equal(r.snatch + r.cj, 300);
  assert.equal(r.snatch, 134);
  near(r.ratio, 1.24, 1e-9);
  assert.equal(splitTotal(0), null);
});

test('percent of max and reps at a percentage', () => {
  near(percentOfMax(85, 100), 85, 1e-9);
  assert.ok(Number.isNaN(percentOfMax(0, 100)));
  assert.equal(repsAtPercent(80), 7);
  assert.equal(repsAtPercent(90), 3);
  assert.equal(repsAtPercent(100), 1);
  assert.equal(repsAtPercent(120), 1);
});

test('equivalent total keeps the Sinclair score the same', () => {
  const eq = equivalentTotal('men', 81, 300, 88);
  near(sinclairCoefficient('men', 88) * eq, sinclairCoefficient('men', 81) * 300, 1e-9);
  near(equivalentTotal('men', 81, 300, 81), 300, 1e-9);
  near(bodyweightMultiple(160, 80), 2, 1e-9);
});

test('rep max, training max, average intensity, class scores and back-off sets', () => {
  near(weightForReps(150, 5), 128.5714, 1e-3);
  assert.equal(weightForReps(150, 1), 150);
  // Epley turned around: the weight for r reps gives the same max back.
  near(oneRepMax(weightForReps(150, 8), 8), 150, 1e-9);
  near(trainingMax(150, 90), 135, 1e-9);
  const t = averageIntensity([{ weight: 100, reps: 6 }, { weight: 110, reps: 4 }, { weight: 120, reps: 2 }, { weight: 0, reps: 3 }], 150);
  assert.equal(t.reps, 12);
  assert.equal(t.volume, 1280);
  near(t.intensity, 71.111, 1e-2);
  assert.equal(averageIntensity([], 150), null);
  const rows = sinclairAtClasses('men', 300);
  assert.equal(rows.length, 7);
  near(rows[0].score, sinclairCoefficient('men', 60) * 300, 1e-9);
  assert.deepEqual(backOffSets(120, 5, 4, 1).map((s) => s.weight), [114, 108, 102, 96]);
  assert.equal(backOffSets(100, 50, 5, 1).length, 1);
});
