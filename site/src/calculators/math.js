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

// SeedData/Generated/SinclairData.swift: the IWF 2021-2024 coefficients, the
// latest set the app has confirmed.
export const SINCLAIR = {
  cycle: 'IWF 2021-2024',
  men: { a: 0.722762521, b: 193.609 },
  women: { a: 0.787004341, b: 153.757 },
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
