// The math behind the free calculators at /calculators/. Pure functions, no DOM,
// shared by the page generator (scripts/calculators/build.mjs, which bakes a
// worked example into every page's HTML), the browser script (main.js) and the
// tests (scripts/calculators/math.test.mjs).
//
// Every number here mirrors the Barforge app, so the site and the app never
// give a lifter two different answers. The source of each is named next to it,
// in the monorepo at ../barforge/shared/ios/Core/Sources/BarforgeCore/. Change
// the app first, then this file.

export const KG_PER_LB = 0.45359237;

// SeedData/Generated/SinclairData.swift: the 2025-2028 coefficients. A and b
// reproduce the Alberta Weightlifting Association's per-bodyweight tables.
export const SINCLAIR = {
  label: '2025-2028 Sinclair coefficients (Alberta Weightlifting Association tables)',
  men: { a: 0.700767819, b: 201.159 },
  women: { a: 0.674107991, b: 163.918 },
};

/** Sinclair coefficient for a bodyweight in kg. 1 at or above b. */
export function sinclairCoefficient(sex, bodyweightKg) {
  const c = sex === 'women' ? SINCLAIR.women : SINCLAIR.men;
  if (!(bodyweightKg > 0)) return NaN;
  if (bodyweightKg >= c.b) return 1;
  const x = Math.log10(bodyweightKg / c.b);
  return Math.pow(10, c.a * x * x);
}

/** Sinclair total, in kg, for a total and bodyweight both in kg. */
export function sinclairTotal(sex, bodyweightKg, totalKg) {
  return totalKg * sinclairCoefficient(sex, bodyweightKg);
}

// Domain/OneRepMax.swift: the four formulas the app offers. Epley is the
// app's default. At one rep every formula returns the weight itself.
export const ONE_RM_FORMULAS = [
  { id: 'epley', name: 'Epley', estimate: (w, r) => w * (1 + r / 30) },
  { id: 'brzycki', name: 'Brzycki', estimate: (w, r) => w * (36 / (37 - Math.min(r, 36))) },
  { id: 'lombardi', name: 'Lombardi', estimate: (w, r) => w * Math.pow(r, 0.1) },
  { id: 'oconnor', name: "O'Connor", estimate: (w, r) => w * (1 + 0.025 * r) },
];

/** Estimated one-rep max. `formula` is an id from ONE_RM_FORMULAS. */
export function oneRepMax(weight, reps, formula = 'epley') {
  if (!(weight > 0) || !(reps >= 1)) return NaN;
  if (reps === 1) return weight;
  const f = ONE_RM_FORMULAS.find((x) => x.id === formula) ?? ONE_RM_FORMULAS[0];
  return f.estimate(weight, reps);
}

/** Round to the nearest increment (the app's WeightRounder, default 1). */
export function roundTo(value, increment = 1) {
  return Math.round(value / increment) * increment;
}

// Domain/Plates.swift and Domain/Vocabulary.swift (BarType). The kg set is a
// weightlifting competition set: change plates stop at 0.5 kg, as on a real
// platform. The app's own fallback carries two pairs of 25s; a web visitor can
// be loading a world-class total, so the 25s here are not limited.
export const PLATES = {
  kg: [25, 20, 15, 10, 5, 2.5, 2, 1.5, 1, 0.5],
  lb: [45, 35, 25, 10, 5, 2.5],
};
// Most of each plate that goes on one side. The app's sets have one pair of
// each smaller plate (two pairs of 10 lb); the big plates are not limited.
const PER_SIDE_LIMIT = {
  kg: [Infinity, Infinity, Infinity, Infinity, 1, 1, 1, 1, 1, 1],
  lb: [Infinity, 1, 1, 2, 1, 1],
};
export const BARS = {
  kg: [
    { id: 'men', label: "Men's bar, 20 kg", weight: 20 },
    { id: 'women', label: "Women's bar, 15 kg", weight: 15 },
    { id: 'youth', label: 'Youth bar, 10 kg', weight: 10 },
  ],
  lb: [{ id: 'lb45', label: '45 lb bar', weight: 45 }],
};

/**
 * Plates for ONE side of the bar, largest first, loading as close to the
 * target as the plates allow without going over it (Domain/PlateSolver.swift).
 * Works in the unit given: kg plates for kg, lb plates for lb. Returns null
 * when the target is below the bar.
 */
export function platesPerSide(target, bar, unit = 'kg') {
  // Hundredths, so 2.5 and 0.5 are whole numbers and nothing drifts.
  const T = Math.round(target * 100);
  const B = Math.round(bar * 100);
  if (!(T >= B)) return null;
  const perSide = Math.floor((T - B) / 2);
  const denoms = PLATES[unit].map((d) => Math.round(d * 100));
  // Exhaustive, not greedy, so a big plate never blocks an exact combination
  // of smaller ones. Ties go to the bigger plates, which are searched first.
  const max = PER_SIDE_LIMIT[unit];
  let best = { load: -1, counts: null };
  const counts = new Array(denoms.length).fill(0);
  (function search(i, load) {
    if (load > best.load) best = { load, counts: counts.slice() };
    if (best.load === perSide || i >= denoms.length) return;
    const fit = Math.min(Math.floor((perSide - load) / denoms[i]), max[i]);
    for (let n = fit; n >= 0; n--) {
      counts[i] = n;
      search(i + 1, load + n * denoms[i]);
      if (best.load === perSide) break;
    }
    counts[i] = 0;
  })(0, 0);
  const plates = [];
  best.counts.forEach((n, i) => { for (let k = 0; k < n; k++) plates.push(denoms[i] / 100); });
  return { plates, loaded: (B + best.load * 2) / 100, target, bar };
}

/** Plates written the way a lifter reads them: "25 + 15". */
export function plateText(plates) {
  return plates.length ? plates.map((p) => formatNumber(p)).join(' + ') : 'no plates';
}

/** "86", "86.5", "2.25": trailing zeros trimmed, at most two decimals. */
export function formatNumber(n, maxDecimals = 2) {
  if (!Number.isFinite(n)) return '-';
  return String(Number(n.toFixed(maxDecimals)));
}

// Domain/RatioCatalog.swift: the lift ratios the app watches, with the same
// healthy ranges and the same caution band either side
// (Domain/RatioDiagnostics.swift classify). The ranges come from public
// community benchmarks, not from one coaching text, and are rough guides.
export const RATIOS = [
  { id: 'cj_snatch', name: 'Clean and jerk to snatch', top: 'cj', bottom: 'snatch', min: 1.2, max: 1.28, tol: 0.06,
    low: 'Your snatch is strong next to your clean and jerk. Build clean and jerk strength and confidence.',
    high: 'Your clean and jerk is strong next to your snatch. Put the time into snatch technique and positions.' },
  { id: 'fsq_clean', name: 'Front squat to clean', top: 'frontSquat', bottom: 'clean', min: 1.13, max: 1.21, tol: 0.06,
    low: 'Your front squat is the limiter. More front squat volume will support the clean.',
    high: 'Plenty of squat strength. The clean is limited by technique and turnover, not legs.' },
  { id: 'bsq_fsq', name: 'Back squat to front squat', top: 'backSquat', bottom: 'frontSquat', min: 1.11, max: 1.19, tol: 0.07,
    low: 'Your back squat is light for your front squat. Add back squat and pulling strength work.',
    high: 'Your front squat lags your back squat. Add front squats and upright-torso work.' },
  { id: 'snatch_fsq', name: 'Snatch to front squat', top: 'snatch', bottom: 'frontSquat', min: 0.78, max: 0.88, tol: 0.07,
    low: 'Strong squat, lighter snatch: the snatch is limited by technique, not strength.',
    high: 'Your snatch is high for your squat. Build leg strength to keep the snatch moving.' },
  { id: 'snatch_bsq', name: 'Snatch to back squat', top: 'snatch', bottom: 'backSquat', min: 0.65, max: 0.71, tol: 0.05,
    low: 'Plenty of raw leg strength. The snatch has technical room to grow into.',
    high: 'Your snatch is riding close to your squat strength. Build the squat before chasing snatch PRs.' },
  { id: 'cj_bsq', name: 'Clean and jerk to back squat', top: 'cj', bottom: 'backSquat', min: 0.73, max: 0.79, tol: 0.05,
    low: 'Your legs are ahead of your clean and jerk. Technique and confidence, not squatting, are the next gains.',
    high: 'Your clean and jerk is near your squat ceiling. Build squat strength to support heavier cleans.' },
  { id: 'ps_snatch', name: 'Power snatch to snatch', top: 'powerSnatch', bottom: 'snatch', min: 0.78, max: 0.87, tol: 0.05,
    low: 'Your power snatch lags. Sharpen the finish and extension: the pull is not making enough height.',
    high: 'Your power snatch is close to your full snatch. Receiving depth and mobility are the limiter, not the pull.' },
  { id: 'pc_clean', name: 'Power clean to clean', top: 'powerClean', bottom: 'clean', min: 0.78, max: 0.87, tol: 0.05,
    low: 'Your power clean lags your full clean. Build the extension and a later, bigger finish.',
    high: 'Your power clean is close to your full clean. Work full-depth receiving and front squat confidence.' },
  { id: 'sb_snatch', name: 'Snatch balance to snatch', top: 'snatchBalance', bottom: 'snatch', min: 0.98, max: 1.1, tol: 0.05,
    low: 'Your snatch balance lags your snatch. The drive under the bar and a fast, stable catch are worth building.',
    high: 'Your snatch balance is well ahead of your snatch. Getting under is not the limiter: look at the pull.' },
  { id: 'ohs_snatch', name: 'Overhead squat to snatch', top: 'overheadSquat', bottom: 'snatch', min: 1.04, max: 1.2, tol: 0.06,
    low: 'Your overhead squat lags your snatch. Overhead stability and the receiving position are the next gains.',
    high: 'Your overhead squat is well ahead of your snatch. The receiving position is ready; the pull and turnover are the limiter.' },
];

export const LIFT_NAMES = {
  snatch: 'Snatch', cj: 'Clean and jerk', clean: 'Clean', frontSquat: 'Front squat', backSquat: 'Back squat',
  powerSnatch: 'Power snatch', powerClean: 'Power clean', snatchBalance: 'Snatch balance', overheadSquat: 'Overhead squat',
};

/**
 * Where a ratio sits: 'ideal' inside the range, 'caution' just outside it (no
 * further than the tolerance), 'low' or 'high' beyond that. `side` says which
 * way it leans, for the advice.
 */
export function classifyRatio(def, value) {
  if (!Number.isFinite(value)) return null;
  if (value >= def.min && value <= def.max) return { status: 'ideal', side: null };
  const side = value < def.min ? 'low' : 'high';
  const distance = side === 'low' ? def.min - value : value - def.max;
  return { status: distance <= def.tol + 1e-9 ? 'caution' : 'off', side };
}

/** Snatch as a percentage of clean and jerk, the usual way it is quoted. */
export function snatchPercentOfCJ(snatch, cj) {
  return snatch > 0 && cj > 0 ? (snatch / cj) * 100 : NaN;
}

/** The percentages the percentage chart lists. */
export const CHART_PERCENTAGES = [50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105];

/** One row per percentage: the raw weight and what the plates can load. */
export function percentageChart(max, unit = 'kg', barWeight = unit === 'kg' ? 20 : 45) {
  return CHART_PERCENTAGES.map((pct) => {
    const raw = (max * pct) / 100;
    const solution = platesPerSide(raw, barWeight, unit);
    return { pct, raw, loaded: solution ? solution.loaded : raw, plates: solution ? solution.plates : null };
  });
}

// ---------- second wave ----------

/** Sinclair total needed for a target score: the target divided by the coefficient, in kg. */
export function totalForSinclair(sex, bodyweightKg, targetScore) {
  const coef = sinclairCoefficient(sex, bodyweightKg);
  return coef > 0 && targetScore > 0 ? targetScore / coef : NaN;
}

// Domain/RobiCalculator.swift and weightlifting/data/robi.json: points =
// 1000 * (total / worldRecordTotal)^b, b = ln 10 / ln 2 = log2(10), so half the
// record scores a tenth of the points. Confirmed against the IWF Robi points
// calculator (https://iwf.sport/results/robi-points/, checked 2026-12-01).
export const ROBI_TENTH_SCORE_RATIO = 2;
export const ROBI_EXPONENT = Math.log(10) / Math.log(ROBI_TENTH_SCORE_RATIO);
// SeedData/Generated/WorldRecordsData.swift: IWF senior world records, as of
// Dec 2, 2026. `standard` marks a class whose figure is still an IWF World
// Standard (no athlete has set it), which the app calls "world-standard".
export const ROBI_AS_OF = 'IWF senior world records, as of 2 December 2026';
export const ROBI_CLASSES = [
  { id: 'm60', sex: 'men', label: '60 kg', total: 307, standard: true },
  { id: 'm65', sex: 'men', label: '65 kg', total: 331, standard: false },
  { id: 'm70', sex: 'men', label: '70 kg', total: 355, standard: false },
  { id: 'm75', sex: 'men', label: '75 kg', total: 366, standard: false },
  { id: 'm85', sex: 'men', label: '85 kg', total: 390, standard: false },
  { id: 'm95', sex: 'men', label: '95 kg', total: 415, standard: false },
  { id: 'm110', sex: 'men', label: '110 kg', total: 432, standard: false },
  { id: 'm110p', sex: 'men', label: '+110 kg', total: 477, standard: true },
  { id: 'w49', sex: 'women', label: '49 kg', total: 215, standard: false },
  { id: 'w53', sex: 'women', label: '53 kg', total: 223, standard: true },
  { id: 'w57', sex: 'women', label: '57 kg', total: 238, standard: false },
  { id: 'w61', sex: 'women', label: '61 kg', total: 254, standard: false },
  { id: 'w69', sex: 'women', label: '69 kg', total: 275, standard: false },
  { id: 'w77', sex: 'women', label: '77 kg', total: 278, standard: false },
  { id: 'w86', sex: 'women', label: '86 kg', total: 291, standard: false },
  { id: 'w86p', sex: 'women', label: '+86 kg', total: 325, standard: true },
];

/** Robi points for a total against a class's record total (both in kg). */
export function robiPoints(totalKg, recordKg) {
  if (!(totalKg > 0) || !(recordKg > 0)) return 0;
  return 1000 * Math.pow(totalKg / recordKg, ROBI_EXPONENT);
}

// Domain/PrilepinTable.swift: the Barforge zones. The app's own calibration of
// Prilepin's chart, not the published chart: the middle bands sit at different
// edges. Same rows as the app, so the site and the app agree.
export const PRILEPIN = [
  { low: 55, high: 65, reps: [3, 6], optimal: 24, range: [18, 30] },
  { low: 65, high: 75, reps: [3, 6], optimal: 24, range: [18, 30] },
  { low: 75, high: 85, reps: [2, 4], optimal: 18, range: [15, 25] },
  { low: 85, high: 90, reps: [2, 3], optimal: 15, range: [10, 20] },
  { low: 90, high: 100, reps: [1, 2], optimal: 7, range: [4, 10] },
];

/** The zone for an intensity in percent. Null below the chart; the last zone includes 100. */
export function prilepinZone(percent) {
  if (!(percent >= PRILEPIN[0].low)) return null;
  return PRILEPIN.find((z) => percent >= z.low && percent < z.high + (z.high === 100 ? 0.001 : 0)) ?? null;
}

/** Set and rep schemes that land on a zone's optimal total: reps per set, sets, total. */
export function prilepinSchemes(zone) {
  const out = [];
  for (let r = zone.reps[0]; r <= zone.reps[1]; r++) {
    const sets = Math.max(1, Math.round(zone.optimal / r));
    out.push({ reps: r, sets, total: r * sets });
  }
  return out;
}

// Meet attempts. The opener is the app's (Domain/Competition/MeetFormat.swift:
// weightlifting openers are 0.95 of the strength anchor). The second and third
// are a common coaching convention, not the app's: the numbers only inform.
export const ATTEMPT_FRACTIONS = [0.95, 0.98, 1.01];

/** Three attempts in kg from a best lift, whole kilograms, each at least 1 kg above the one before. */
export function attemptLadder(bestKg) {
  if (!(bestKg > 0)) return null;
  const out = [];
  for (const f of ATTEMPT_FRACTIONS) {
    let a = Math.round(bestKg * f);
    if (out.length && a <= out[out.length - 1]) a = out[out.length - 1] + 1;
    out.push(a);
  }
  return out;
}

/** A weight converted between units, with what the plates can load of it. */
export function convertWeight(value, from) {
  const to = from === 'kg' ? 'lb' : 'kg';
  const exact = from === 'kg' ? value / KG_PER_LB : value * KG_PER_LB;
  const bar = BARS[to][0].weight;
  const load = platesPerSide(exact, bar, to);
  return { to, exact, bar, load };
}

// ---------- third wave ----------

// Domain/RampLadder.swift (the default ladders) and Domain/WarmUpEngine.swift
// (squatRampSets: squats skip the ladder). Percentages are of today's first
// working set. Unlike the app, which rounds to the gym's nearest step and trims
// by the day's working sets, rungs here are rounded down to what the plates can
// load. As in the app, a rung that does not climb is dropped.
export const WARMUP_LADDERS = {
  snatch: { name: 'Snatch', barSets: 1, barReps: 5, rest: 60, rungs: [
    { percent: 50, reps: 3, sets: 2 }, { percent: 70, reps: 2, sets: 1 }, { percent: 85, reps: 1, sets: 1 }, { percent: 92, reps: 1, sets: 1 }] },
  cj: { name: 'Clean and jerk', barSets: 1, barReps: 5, rest: 60, rungs: [
    { percent: 50, reps: 3, sets: 2 }, { percent: 70, reps: 2, sets: 1 }, { percent: 85, reps: 1, sets: 1 }] },
  // minBarMultiple: squatSecondSetBarMultiple, no loaded set at or under twice the bar.
  squat: { name: 'Squat', barSets: 1, barReps: 5, rest: 60, minBarMultiple: 2, rungs: [
    { percent: 70, reps: 2, sets: 1 }] },
  squatSingles: { name: 'Squat singles', barSets: 1, barReps: 5, rest: 60, minBarMultiple: 2, rungs: [
    { percent: 70, reps: 2, sets: 1 }, { percent: 85, reps: 1, sets: 1 }] },
  strength: { name: 'Pull', barSets: 1, barReps: 5, rest: 60, rungs: [
    { percent: 60, reps: 3, sets: 1 }, { percent: 80, reps: 1, sets: 1 }] },
};

/** The ramp to a first working weight: the bar, then each rung loaded as the plates allow. */
export function warmUpRamp(workWeight, bar, unit, family) {
  const ladder = WARMUP_LADDERS[family] ?? WARMUP_LADDERS.snatch;
  if (!(workWeight > bar)) return null;
  const rows = [];
  if (ladder.barSets > 0) rows.push({ label: 'Empty bar', weight: bar, reps: ladder.barReps, sets: ladder.barSets, percent: null });
  const rungs = workWeight > bar * (ladder.minBarMultiple ?? 1) ? ladder.rungs : [];
  let last = bar;
  for (const r of rungs) {
    const sol = platesPerSide(workWeight * r.percent / 100, bar, unit);
    if (!sol || !(sol.loaded > last) || !(sol.loaded < workWeight)) continue;
    last = sol.loaded;
    rows.push({ label: `${r.percent}%`, weight: sol.loaded, reps: r.reps, sets: r.sets, percent: r.percent });
  }
  return { ladder, rows };
}

// Senior IWF bodyweight categories in force from 1 August 2026, as the app
// lists them (weightlifting/data/iwf_weight_classes.json). Youth categories differ.
export const WEIGHT_CLASS_LIMITS = {
  men: [60, 65, 70, 75, 85, 95, 110],
  women: [49, 53, 57, 61, 69, 77, 86],
};

/** The category a bodyweight (kg) falls in: at or under the limit, else the plus class. */
export function weightClassFor(sex, bodyweightKg) {
  const limits = WEIGHT_CLASS_LIMITS[sex === 'women' ? 'women' : 'men'];
  if (!(bodyweightKg > 0)) return null;
  const i = limits.findIndex((l) => bodyweightKg <= l + 1e-9);
  if (i === -1) {
    const top = limits[limits.length - 1];
    return { label: `+${top} kg`, limit: null, above: top, lower: top, upper: null };
  }
  return { label: `${limits[i]} kg`, limit: limits[i], above: i > 0 ? limits[i - 1] : null, lower: i > 0 ? limits[i - 1] : null, upper: i + 1 < limits.length ? limits[i + 1] : null };
}

/** Weight on a bar from the plates on one side. `counts` maps plate size to how many go on each side. */
export function barbellTotal(bar, counts) {
  const side = Object.entries(counts).reduce((sum, [plate, n]) => sum + Number(plate) * n, 0);
  return { side, total: bar + 2 * side };
}

/** Volume load (tonnage) of sets x reps x weight, and the average intensity if a max is known. */
export function trainingVolume(sets, reps, weight, max) {
  const volume = sets * reps * weight;
  return { volume, reps: sets * reps, intensity: max > 0 ? (weight / max) * 100 : null };
}

// ---------- fourth wave: plain arithmetic on formulas already above ----------

/** Split a target total into a snatch and a clean and jerk at the middle of the app's usual ratio range. */
export function splitTotal(total) {
  if (!(total > 0)) return null;
  const def = RATIOS.find((r) => r.id === 'cj_snatch');
  const mid = (def.min + def.max) / 2;
  const snatch = Math.round(total / (1 + mid));
  // Rounded inward, so both ends are inside the range. The 1e-9 absorbs float
  // error on totals that divide exactly.
  return { snatch, cj: total - snatch, ratio: mid, snatchLow: Math.ceil(total / (1 + def.max) - 1e-9), snatchHigh: Math.floor(total / (1 + def.min) + 1e-9) };
}

/** A weight as a percentage of a max. */
export function percentOfMax(weight, max) {
  return weight > 0 && max > 0 ? (weight / max) * 100 : NaN;
}

/** Reps you can usually do at a percentage of your max: the Epley formula turned around. At least 1. */
export function repsAtPercent(percent) {
  if (!(percent > 0)) return NaN;
  return Math.max(1, Math.floor(30 * (100 / percent - 1) + 1e-9));
}

/** The total at another bodyweight that scores the same Sinclair as this one. */
export function equivalentTotal(sex, bodyweightKg, totalKg, newBodyweightKg) {
  const a = sinclairCoefficient(sex, bodyweightKg), b = sinclairCoefficient(sex, newBodyweightKg);
  return a > 0 && b > 0 && totalKg > 0 ? (totalKg * a) / b : NaN;
}

/** A lift as a multiple of bodyweight. */
export function bodyweightMultiple(lift, bodyweight) {
  return lift > 0 && bodyweight > 0 ? lift / bodyweight : NaN;
}

// ---------- fifth wave: plain arithmetic on formulas already above ----------

/** The weight you can usually lift for a number of reps from a max: the Epley formula turned around. */
export function weightForReps(max, reps) {
  if (!(max > 0) || !(reps >= 1)) return NaN;
  return reps === 1 ? max : max / (1 + reps / 30);
}

/** A training max: a chosen percentage of a max. */
export function trainingMax(max, percent) {
  return max > 0 && percent > 0 ? (max * percent) / 100 : NaN;
}

/** Totals for several weight and rep pairs: reps, volume load, average weight per rep, and average intensity if a max is known. */
export function averageIntensity(rows, max) {
  const valid = rows.filter((r) => r.weight > 0 && r.reps >= 1);
  const reps = valid.reduce((n, r) => n + r.reps, 0);
  if (!reps) return null;
  const volume = valid.reduce((n, r) => n + r.weight * r.reps, 0);
  const average = volume / reps;
  return { reps, volume, average, intensity: max > 0 ? (average / max) * 100 : null };
}

/** The Sinclair total a total would score at each senior category limit, for one sex. */
export function sinclairAtClasses(sex, totalKg) {
  if (!(totalKg > 0)) return [];
  const limits = WEIGHT_CLASS_LIMITS[sex === 'women' ? 'women' : 'men'];
  return limits.map((limit) => ({ limit, score: sinclairCoefficient(sex, limit) * totalKg }));
}

/** Back-off sets: each one a fixed percentage lighter than the one before, from a top set, rounded to a loadable step. */
export function backOffSets(top, dropPercent, count, step = 1) {
  if (!(top > 0) || !(dropPercent > 0) || !(count >= 1)) return [];
  const sets = [];
  for (let i = 1; i <= count; i++) {
    const pct = 100 - dropPercent * i;
    if (pct <= 0) break;
    sets.push({ pct, weight: roundTo((top * pct) / 100, step) });
  }
  return sets;
}
