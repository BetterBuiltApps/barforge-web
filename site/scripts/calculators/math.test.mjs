// Tests for src/calculators/math.js. Run: npm run test:calculators --prefix site
// The pinned values are the app's own (../barforge/shared/ios/Tests/CalculatorTests.swift),
// so a drift between the site and the app fails here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  sinclairCoefficient, sinclairTotal, oneRepMax, platesPerSide, classifyRatio, RATIOS,
  snatchPercentOfCJ, percentageChart, formatNumber, plateText,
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
