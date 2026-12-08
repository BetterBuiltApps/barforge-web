// What each calculator shows for a set of inputs, as an HTML string. One copy,
// used twice: scripts/calculators/build.mjs bakes the worked example into the
// page (so search engines, AI crawlers and visitors without JavaScript see a real
// answer), and main.js redraws it as the visitor types. Because both call the
// same function, the baked answer and the live one can never disagree.
import {
  sinclairCoefficient, KG_PER_LB, oneRepMax, ONE_RM_FORMULAS, roundTo, platesPerSide, plateText,
  formatNumber, BARS, RATIOS, LIFT_NAMES, classifyRatio, snatchPercentOfCJ, percentageChart,
  totalForSinclair, splitTotal, percentOfMax, repsAtPercent, equivalentTotal, bodyweightMultiple, weightForReps, trainingMax, averageIntensity, sinclairAtClasses, backOffSets, PLATES, WARMUP_LADDERS, warmUpRamp, weightClassFor, barbellTotal, trainingVolume, ROBI_CLASSES, robiPoints, ROBI_AS_OF, prilepinZone, prilepinSchemes, attemptLadder, convertWeight,
} from './math.js';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (v) => { const n = parseFloat(String(v ?? '').replace(',', '.')); return Number.isFinite(n) ? n : NaN; };
const stat = (label, value, accent) =>
  `<div class="calc-stat"><span class="calc-stat-label">${label}</span><span class="calc-stat-value${accent ? ' is-accent' : ''}">${value}</span></div>`;
// "an 81 kg man", "a 300 kg total": the article as the number is spoken.
const article = (n) => { const i = String(Math.trunc(n)); return i.startsWith('8') || i === '11' || i === '18' ? 'an' : 'a'; };
// Past any lift on record: a typo, most likely (an extra digit). Without a cap
// the plate list for 300200 kg would run to thousands of plates.
const MAX_KG = 600;
const tooHeavy = (value, unit) => value * (unit === 'lb' ? KG_PER_LB : 1) > MAX_KG;
const TOO_HEAVY = 'That is heavier than any lift on record. Check the number.';
const prompt = (text) => `<p class="calc-sentence">${text}</p>`;

/** Bar options for a unit, as <option> tags. */
export function barOptions(unit, selected) {
  const bars = BARS[unit === 'lb' ? 'lb' : 'kg'];
  const sel = bars.some((b) => String(b.weight) === String(selected)) ? String(selected) : String(bars[0].weight);
  return bars.map((b) => `<option value="${b.weight}"${String(b.weight) === sel ? ' selected' : ''}>${esc(b.label)}</option>`).join('');
}

/** A bar drawn with its plates, one side mirrored. Decorative: the text says the same. */
function barDrawing(plates, unit) {
  const cls = (p) => `plate plate-${String(unit === 'lb' ? `lb${p}` : p).replace('.', '-')}`;
  const side = plates.map((p) => `<span class="${cls(p)}"></span>`).join('');
  const mirrored = plates.slice().reverse().map((p) => `<span class="${cls(p)}"></span>`).join('');
  return `<div class="bar-drawing" aria-hidden="true"><span class="bar-sleeve">${mirrored}</span><span class="bar-shaft"></span><span class="bar-sleeve">${side}</span></div>`;
}


const plateKey = (p) => String(p).replace('.', '_');
/** The "plates on each side" inputs for a unit, as HTML. `counts` holds saved values by plate. */
export function plateFields(unit, counts = {}) {
  return PLATES[unit === 'lb' ? 'lb' : 'kg'].map((p) =>
    `<label class="calc-field"><span>${p} ${unit === 'lb' ? 'lb' : 'kg'}</span><input type="number" name="p_${plateKey(p)}" inputmode="numeric" min="0" max="20" step="1" value="${counts[p] ?? 0}"></label>`).join('');
}

export const results = {
  sinclair(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const k = unit === 'lb' ? KG_PER_LB : 1;
    const bw = num(s.bodyweight), total = num(s.total);
    if (!(bw >= 20) || !(total > 0)) return prompt('Enter your bodyweight and your total.');
    if (tooHeavy(total, unit) || bw * k > 300) return prompt(TOO_HEAVY);
    const coef = sinclairCoefficient(s.sex, bw * k);
    const score = total * k * coef;
    const who = s.sex === 'women' ? 'woman' : 'man';
    return `<div class="calc-stats">${stat('Sinclair total', score.toFixed(1), true)}${stat('Coefficient', coef.toFixed(4))}</div>`
      + prompt(`${article(bw) === 'an' ? 'An' : 'A'} ${formatNumber(bw)} ${unit} ${who} with ${article(total)} ${formatNumber(total)} ${unit} total has a Sinclair total of ${score.toFixed(1)}${unit === 'lb' ? ' (Sinclair is always scored in kg)' : ''}.`);
  },

  oneRepMax(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const w = num(s.weight), reps = Math.round(num(s.reps));
    if (!(w > 0) || !(reps >= 1 && reps <= 10)) return prompt('Enter the weight you lifted and how many reps, 1 to 10.');
    if (tooHeavy(w, unit)) return prompt(TOO_HEAVY);
    const est = roundTo(oneRepMax(w, reps, 'epley'), 1);
    const formulas = ONE_RM_FORMULAS.map((f) => `<tr><th scope="row">${esc(f.name)}${f.id === 'epley' ? ' (used above)' : ''}</th><td>${formatNumber(roundTo(oneRepMax(w, reps, f.id), 1))} ${unit}</td></tr>`).join('');
    const pcts = [60, 65, 70, 75, 80, 85, 90, 95, 100]
      .map((p) => `<tr><th scope="row">${p}%</th><td>${formatNumber(roundTo((est * p) / 100, 1))} ${unit}</td></tr>`).join('');
    return `<div class="calc-stats">${stat('Estimated 1RM', `${formatNumber(est)} ${unit}`, true)}${stat('From', `${formatNumber(w)} × ${reps}`)}</div>`
      + prompt(reps === 1 ? `A single at ${formatNumber(w)} ${unit} is your 1RM: ${formatNumber(w)} ${unit}.` : `${formatNumber(w)} ${unit} for ${reps} reps estimates a one-rep max of about ${formatNumber(est)} ${unit}.`)
      + `<div class="calc-tables"><table class="calc-table"><caption>Each formula</caption><tbody>${formulas}</tbody></table>`
      + `<table class="calc-table"><caption>Training percentages of ${formatNumber(est)} ${unit}</caption><tbody>${pcts}</tbody></table></div>`;
  },

  plates(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const target = num(s.target);
    const bar = num(s.bar) || BARS[unit][0].weight;
    if (!(target > 0)) return prompt('Enter the weight you want on the bar.');
    if (tooHeavy(target, unit)) return prompt(TOO_HEAVY);
    const sol = platesPerSide(target, bar, unit);
    if (!sol) return prompt(`${formatNumber(target)} ${unit} is lighter than the ${formatNumber(bar)} ${unit} bar.`);
    const exact = Math.abs(sol.loaded - target) < 1e-6;
    return `<div class="calc-stats">${stat('Each side', plateText(sol.plates), true)}${stat('On the bar', `${formatNumber(sol.loaded)} ${unit}`)}</div>`
      + barDrawing(sol.plates, unit)
      + prompt(exact
        ? `For ${formatNumber(target)} ${unit} on ${article(bar)} ${formatNumber(bar)} ${unit} bar, load ${plateText(sol.plates)} on each side.`
        : `${formatNumber(target)} ${unit} can't be loaded exactly with standard plates. The closest without going over is ${formatNumber(sol.loaded)} ${unit}: ${plateText(sol.plates)} on each side.`);
  },

  percentage(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const max = num(s.max);
    const bar = num(s.bar) || BARS[unit][0].weight;
    if (!(max > 0)) return prompt('Enter your best lift, your one-rep max.');
    if (tooHeavy(max, unit)) return prompt(TOO_HEAVY);
    const rows = percentageChart(max, unit, bar).map((r) =>
      `<tr${r.pct === 100 ? ' class="is-max"' : ''}><th scope="row">${r.pct}%</th><td>${formatNumber(r.loaded)} ${unit}</td><td>${r.plates ? esc(plateText(r.plates)) : 'Below the bar'}</td></tr>`).join('');
    return prompt(`Working weights for ${article(max)} ${formatNumber(max)} ${unit} max, rounded down to what the plates can load on ${article(bar)} ${formatNumber(bar)} ${unit} bar.`)
      + `<div class="calc-table-wrap"><table class="calc-table is-wide"><thead><tr><th scope="col">Percent</th><th scope="col">Weight</th><th scope="col">Plates each side</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  },

  snatchCj(s) {
    const sn = num(s.snatch), cj = num(s.cj);
    if (!(sn > 0) || !(cj > 0)) return prompt('Enter your best snatch and your best clean and jerk, in the same unit.');
    const pct = snatchPercentOfCJ(sn, cj);
    const def = RATIOS.find((r) => r.id === 'cj_snatch');
    const c = classifyRatio(def, cj / sn);
    const lowSn = cj / def.max, highSn = cj / def.min;
    return `<div class="calc-stats">${stat('Snatch is', `${pct.toFixed(1)}% of C&amp;J`, true)}${stat('C&amp;J is', `${(cj / sn).toFixed(2)} × snatch`)}</div>`
      + statusLine(c, def)
      + prompt(`For ${article(cj)} ${formatNumber(cj)} clean and jerk, a snatch of about ${formatNumber(Math.ceil(lowSn))} to ${formatNumber(Math.floor(highSn))} sits in the usual range.`);
  },

  sinclairTarget(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const k = unit === 'lb' ? KG_PER_LB : 1;
    const bw = num(s.bodyweight), target = num(s.target);
    if (!(bw >= 20) || !(target > 0)) return prompt('Enter your bodyweight and the Sinclair total you are aiming for.');
    if (bw * k > 300 || target > 1200) return prompt(TOO_HEAVY);
    const coef = sinclairCoefficient(s.sex, bw * k);
    const needKg = target / coef;
    const need = needKg / k;
    const whole = Math.ceil(need - 1e-9);
    const who = s.sex === 'women' ? 'woman' : 'man';
    return `<div class="calc-stats">${stat('Total needed', `${formatNumber(whole)} ${unit}`, true)}${stat('Coefficient', coef.toFixed(4))}</div>`
      + prompt(`${article(bw) === 'an' ? 'An' : 'A'} ${formatNumber(bw)} ${unit} ${who} needs a total of about ${formatNumber(roundTo(need, 0.1))} ${unit} to reach a Sinclair total of ${formatNumber(target)}. Rounded up to a whole ${unit}, that is ${formatNumber(whole)} ${unit}.`);
  },

  robi(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const k = unit === 'lb' ? KG_PER_LB : 1;
    const cls = ROBI_CLASSES.find((c) => c.id === s.cls) ?? ROBI_CLASSES.find((c) => c.id === 'm85');
    const total = num(s.total);
    if (!(total > 0)) return prompt('Enter your total and pick your bodyweight category.');
    if (tooHeavy(total, unit)) return prompt(TOO_HEAVY);
    const totalKg = total * k;
    const pts = robiPoints(totalKg, cls.total);
    const pct = (totalKg / cls.total) * 100;
    const ref = cls.standard ? 'world-standard' : 'world-record';
    const who = cls.sex === 'women' ? "women's" : "men's";
    return `<div class="calc-stats">${stat('Robi points', String(Math.round(pts)), true)}${stat('Of the record', `${pct.toFixed(1)}%`)}</div>`
      + prompt(`A ${formatNumber(total)} ${unit} total is ${pct.toFixed(1)}% of the ${who} ${cls.label} ${ref} total (${cls.total} kg), which scores ${Math.round(pts)} Robi points. The ${ref} total scores 1000.`);
  },

  prilepin(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const max = num(s.max), pct = num(s.percent);
    if (!(max > 0) || !(pct > 0)) return prompt('Enter your max and the percentage you plan to train at.');
    if (tooHeavy(max, unit)) return prompt(TOO_HEAVY);
    const weight = roundTo((max * pct) / 100, 1);
    const zone = prilepinZone(pct);
    const head = `<div class="calc-stats">${stat('Working weight', `${formatNumber(weight)} ${unit}`, true)}${stat('Zone', zone ? `${zone.low}-${zone.high}%` : '-')}</div>`;
    if (!zone) {
      return head + prompt(pct < 55
        ? `${formatNumber(pct)}% is below the chart. Light work like this is not capped: use it for warm-ups and technique.`
        : `${formatNumber(pct)}% is above your max, so sets should be singles at most. Take attempts like this only on a planned max day.`);
    }
    const rows = prilepinSchemes(zone).map((r) => `<tr><th scope="row">${r.sets} sets of ${r.reps}</th><td>${r.total} reps</td></tr>`).join('');
    return head
      + prompt(`At ${formatNumber(pct)}% the zone is ${zone.low}-${zone.high}%: ${zone.reps[0]} to ${zone.reps[1]} reps per set, about ${zone.optimal} reps in total, and no more than ${zone.range[0]} to ${zone.range[1]} for the session. For a ${formatNumber(max)} ${unit} max, that is ${formatNumber(weight)} ${unit}.`)
      + `<div class="calc-tables"><table class="calc-table"><caption>Sets that fit the zone at ${formatNumber(weight)} ${unit}</caption><tbody>${rows}</tbody></table></div>`;
  },

  attempts(s) {
    const sn = num(s.snatch), cj = num(s.cj);
    if (!(sn > 0) && !(cj > 0)) return prompt('Enter the snatch and the clean and jerk you expect to make at the meet, in kg.');
    if (sn > MAX_KG || cj > MAX_KG) return prompt(TOO_HEAVY);
    const a = attemptLadder(sn), b = attemptLadder(cj);
    const row = (name, l) => l ? `<tr><th scope="row">${name}</th>${l.map((v) => `<td>${v} kg</td>`).join('')}</tr>` : '';
    const total = a && b ? `<div class="calc-stats">${stat('Total if you make all six', `${a[2] + b[2]} kg`, true)}${stat('Openers', `${a[0]} + ${b[0]} kg`)}</div>` : '';
    return total
      + `<div class="calc-table-wrap"><table class="calc-table"><thead><tr><th scope="col">Lift</th><th scope="col">1st</th><th scope="col">2nd</th><th scope="col">3rd</th></tr></thead><tbody>${row('Snatch', a)}${row('Clean and jerk', b)}</tbody></table></div>`
      + prompt(`${[a && `For a ${formatNumber(sn)} kg snatch, open at ${a[0]} kg, then ${a[1]} kg, then ${a[2]} kg`, b && `for a ${formatNumber(cj)} kg clean and jerk, open at ${b[0]} kg, then ${b[1]} kg, then ${b[2]} kg`].filter(Boolean).join('; ')}.`);
  },

  convert(s) {
    const from = s.direction === 'lb' ? 'lb' : 'kg';
    const w = num(s.weight);
    if (!(w > 0)) return prompt('Enter the weight to convert.');
    if (tooHeavy(w, from)) return prompt(TOO_HEAVY);
    const c = convertWeight(w, from);
    const exact = roundTo(c.exact, 0.01);
    const loadLine = !c.load
      ? `${formatNumber(exact)} ${c.to} is lighter than the ${c.bar} ${c.to} bar.`
      : Math.abs(c.load.loaded - c.exact) < 0.005
        ? `It loads exactly: ${plateText(c.load.plates)} on each side of a ${c.bar} ${c.to} bar.`
        : `Closest you can load without going over is ${formatNumber(c.load.loaded)} ${c.to}: ${plateText(c.load.plates)} on each side of a ${c.bar} ${c.to} bar.`;
    return `<div class="calc-stats">${stat('Converted', `${formatNumber(exact)} ${c.to}`, true)}${stat('Loadable', c.load ? `${formatNumber(c.load.loaded)} ${c.to}` : '-')}</div>`
      + prompt(`${formatNumber(w)} ${from} is ${formatNumber(exact)} ${c.to}. ${loadLine}`);
  },

  total(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const k = unit === 'lb' ? KG_PER_LB : 1;
    const sn = num(s.snatch), cj = num(s.cj), bw = num(s.bodyweight);
    if (!(sn > 0) || !(cj > 0)) return prompt('Enter your best snatch and your best clean and jerk.');
    if (tooHeavy(sn, unit) || tooHeavy(cj, unit)) return prompt(TOO_HEAVY);
    const total = sn + cj;
    const withScore = bw >= 20 && bw * k <= 300;
    const coef = withScore ? sinclairCoefficient(s.sex, bw * k) : null;
    const score = withScore ? total * k * coef : null;
    const stats = stat('Total', `${formatNumber(total)} ${unit}`, true) + (withScore ? stat('Sinclair total', score.toFixed(1)) : stat('Snatch is', `${snatchPercentOfCJ(sn, cj).toFixed(1)}% of C&amp;J`));
    return `<div class="calc-stats">${stats}</div>`
      + prompt(`A ${formatNumber(sn)} ${unit} snatch and ${article(cj)} ${formatNumber(cj)} ${unit} clean and jerk make a ${formatNumber(total)} ${unit} total.${withScore ? ` At ${formatNumber(bw)} ${unit} bodyweight, that is a Sinclair total of ${score.toFixed(1)}.` : ' Add your bodyweight to see your Sinclair total.'}`);
  },

  weightClass(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const k = unit === 'lb' ? KG_PER_LB : 1;
    const bw = num(s.bodyweight);
    if (!(bw >= 20)) return prompt('Enter your bodyweight.');
    if (bw * k > 300) return prompt(TOO_HEAVY);
    const kg = bw * k;
    const c = weightClassFor(s.sex, kg);
    const who = s.sex === 'women' ? "women's" : "men's";
    const show = (v) => `${formatNumber(roundTo(v / k, 0.1))} ${unit}`;
    const room = c.limit ? (c.limit - kg < 0.05 ? 'You are right at the limit.' : `You are ${show(c.limit - kg)} under the limit.`) : `The ${who} +${c.above} kg category has no upper limit.`;
    const drop = c.lower ? ` The category below tops out at ${c.lower} kg (${show(kg - c.lower)} lighter than you).` : '';
    return `<div class="calc-stats">${stat('Weight category', c.label, true)}${stat('Your bodyweight', `${formatNumber(roundTo(bw, 0.1))} ${unit}`)}</div>`
      + prompt(`At ${formatNumber(roundTo(bw, 0.1))} ${unit}${unit === 'lb' ? ` (${formatNumber(roundTo(kg, 0.1))} kg)` : ''} you compete in the ${who} ${c.label} category. ${room}${drop}`);
  },

  barbellWeight(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const bar = num(s.bar) || BARS[unit][0].weight;
    const counts = {};
    for (const p of PLATES[unit]) counts[p] = Math.max(0, Math.min(20, Math.floor(num(s[`p_${plateKey(p)}`]) || 0)));
    const t = barbellTotal(bar, counts);
    const plates = [];
    for (const p of PLATES[unit]) for (let i = 0; i < counts[p]; i++) plates.push(p);
    return `<div class="calc-stats">${stat('On the bar', `${formatNumber(t.total)} ${unit}`, true)}${stat('Each side', plates.length ? plateText(plates) : 'no plates')}</div>`
      + (plates.length ? barDrawing(plates, unit) : '')
      + prompt(plates.length
        ? `${formatNumber(bar)} ${unit} bar plus ${plateText(plates)} on each side is ${formatNumber(bar)} + 2 × ${formatNumber(t.side)} = ${formatNumber(t.total)} ${unit}.`
        : `With no plates, the bar weighs ${formatNumber(bar)} ${unit}.`);
  },

  warmup(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const family = Object.hasOwn(WARMUP_LADDERS, s.lift) ? s.lift : 'snatch';
    const work = num(s.weight);
    const bar = num(s.bar) || BARS[unit][0].weight;
    if (!(work > 0)) return prompt('Enter the weight of your first working set.');
    if (tooHeavy(work, unit)) return prompt(TOO_HEAVY);
    const ramp = warmUpRamp(work, bar, unit, family);
    if (!ramp) return prompt(`${formatNumber(work)} ${unit} is no heavier than the ${formatNumber(bar)} ${unit} bar. There is nothing to ramp up to.`);
    const rows = ramp.rows.map((r) => `<tr><th scope="row">${r.label}</th><td>${formatNumber(r.weight)} ${unit}</td><td>${r.sets > 1 ? `${r.sets} sets of ${r.reps}` : `${r.reps} ${r.reps === 1 ? 'rep' : 'reps'}`}</td></tr>`).join('');
    return `<div class="calc-stats">${stat('Sets in the ramp', String(ramp.rows.reduce((n, r) => n + r.sets, 0)), true)}${stat('Then', `${formatNumber(work)} ${unit}`)}</div>`
      + `<div class="calc-table-wrap"><table class="calc-table"><thead><tr><th scope="col">Step</th><th scope="col">Weight</th><th scope="col">Do</th></tr></thead><tbody>${rows}</tbody></table></div>`
      + prompt(`For a first working set of ${formatNumber(work)} ${unit}, warm up the ${ramp.ladder.name.toLowerCase()} with the bar${ramp.rows.slice(1).map((r) => `, then ${formatNumber(r.weight)} ${unit}`).join('')}. Rest about ${ramp.ladder.rest} seconds between ramp sets.`);
  },

  volume(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const sets = Math.round(num(s.sets)), reps = Math.round(num(s.reps)), w = num(s.weight), max = num(s.max);
    if (!(sets >= 1) || !(reps >= 1) || !(w > 0)) return prompt('Enter the sets, the reps per set and the weight.');
    if (sets > 200 || reps > 200 || tooHeavy(w, unit)) return prompt(TOO_HEAVY);
    const v = trainingVolume(sets, reps, w, max);
    const stats = stat('Volume load', `${formatNumber(v.volume)} ${unit}`, true) + stat('Total reps', String(v.reps)) + (v.intensity ? stat('Intensity', `${v.intensity.toFixed(0)}% of max`) : '');
    return `<div class="calc-stats">${stats}</div>`
      + prompt(`${sets} sets of ${reps} at ${formatNumber(w)} ${unit} is ${v.reps} reps and a volume load of ${formatNumber(v.volume)} ${unit} (${sets} × ${reps} × ${formatNumber(w)}).${v.intensity ? ` At ${v.intensity.toFixed(0)}% of a ${formatNumber(max)} ${unit} max.` : ''}`);
  },

  totalSplit(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const total = num(s.total);
    if (!(total > 0)) return prompt('Enter the total you are aiming for.');
    if (tooHeavy(total, unit)) return prompt(TOO_HEAVY);
    const r = splitTotal(total);
    return `<div class="calc-stats">${stat('Snatch', `${formatNumber(r.snatch)} ${unit}`, true)}${stat('Clean and jerk', `${formatNumber(r.cj)} ${unit}`, true)}</div>`
      + prompt(`${article(total) === 'an' ? 'An' : 'A'} ${formatNumber(total)} ${unit} total splits into about ${article(r.snatch)} ${formatNumber(r.snatch)} ${unit} snatch and ${article(r.cj)} ${formatNumber(r.cj)} ${unit} clean and jerk, with the clean and jerk at ${r.ratio.toFixed(2)} times the snatch.${r.snatchLow < r.snatchHigh ? ` Anywhere from ${article(r.snatchLow)} ${formatNumber(r.snatchLow)} to ${formatNumber(r.snatchHigh)} ${unit} for the snatch is in the usual range.` : ''}`);
  },

  percentOf(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const w = num(s.weight), max = num(s.max);
    if (!(w > 0) || !(max > 0)) return prompt('Enter the weight and your max.');
    if (tooHeavy(w, unit) || tooHeavy(max, unit)) return prompt(TOO_HEAVY);
    const pct = percentOfMax(w, max);
    const note = pct > 100 ? ' That is above your max, so it would be a new personal best.' : pct >= 90 ? ' That is a heavy single or double.' : pct >= 80 ? ' That is strength work, usually 2 to 4 reps.' : pct >= 60 ? ' That is a working weight for technique and volume.' : ' That is light work, good for warm-ups and technique.';
    return `<div class="calc-stats">${stat('Percent of max', `${pct.toFixed(1)}%`, true)}${stat('Weight', `${formatNumber(w)} ${unit}`)}</div>`
      + prompt(`${formatNumber(w)} ${unit} is ${pct.toFixed(1)}% of ${article(max)} ${formatNumber(max)} ${unit} max.${note}`);
  },

  repsAt(s) {
    const pct = num(s.percent);
    if (!(pct >= 30 && pct <= 120)) return prompt('Enter a percentage of your max, from 30 to 120.');
    const reps = repsAtPercent(pct);
    const rows = [60, 65, 70, 75, 80, 85, 90, 95, 100].map((p) => `<tr><th scope="row">${p}%</th><td>${repsAtPercent(p)}</td></tr>`).join('');
    const caution = pct < 75 ? ' Below 75% the estimate is rough, because a long set depends more on endurance than strength.' : '';
    return `<div class="calc-stats">${stat('Reps', pct > 100 ? '0' : String(reps), true)}${stat('At', `${formatNumber(pct)}% of max`)}</div>`
      + prompt(pct > 100 ? `${formatNumber(pct)}% is above your max, so a single would be a new personal best.` : `You can usually do about ${reps} ${reps === 1 ? 'rep' : 'reps'} at ${formatNumber(pct)}% of your max, close to failure.${caution}`)
      + `<div class="calc-tables"><table class="calc-table"><caption>Reps by percentage (Epley)</caption><tbody>${rows}</tbody></table></div>`;
  },

  sinclairEquivalent(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const k = unit === 'lb' ? KG_PER_LB : 1;
    const bw = num(s.bodyweight), total = num(s.total), nbw = num(s.newBodyweight);
    if (!(bw >= 20) || !(total > 0) || !(nbw >= 20)) return prompt('Enter your bodyweight, your total and the bodyweight to compare with.');
    if (tooHeavy(total, unit) || bw * k > 300 || nbw * k > 300) return prompt(TOO_HEAVY);
    const eq = equivalentTotal(s.sex, bw * k, total * k, nbw * k) / k;
    const score = sinclairCoefficient(s.sex, bw * k) * total * k;
    const diff = eq - total;
    const dir = diff > 0 ? `${formatNumber(roundTo(diff, 0.1))} ${unit} more` : diff < 0 ? `${formatNumber(roundTo(-diff, 0.1))} ${unit} less` : 'the same';
    return `<div class="calc-stats">${stat(`Equal total at ${formatNumber(nbw)} ${unit}`, `${formatNumber(roundTo(eq, 0.1))} ${unit}`, true)}${stat('Sinclair total', score.toFixed(1))}</div>`
      + prompt(`A ${formatNumber(total)} ${unit} total at ${formatNumber(bw)} ${unit} scores a Sinclair total of ${score.toFixed(1)}. To score the same at ${formatNumber(nbw)} ${unit}, you would need ${formatNumber(roundTo(eq, 0.1))} ${unit}, which is ${dir} than you lift now.`);
  },

  bodyweightMultiples(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const bw = num(s.bodyweight);
    if (!(bw >= 20)) return prompt('Enter your bodyweight, then at least one lift.');
    const keys = ['snatch', 'cj', 'frontSquat', 'backSquat'];
    const rows = keys.map((k) => ({ k, v: num(s[k]) })).filter((r) => r.v > 0);
    if (!rows.length) return prompt('Enter at least one lift to compare with your bodyweight.');
    if (rows.some((r) => tooHeavy(r.v, unit))) return prompt(TOO_HEAVY);
    const items = rows.map((r) => `<tr><th scope="row">${LIFT_NAMES[r.k]}</th><td>${formatNumber(r.v)} ${unit}</td><td>${bodyweightMultiple(r.v, bw).toFixed(2)} × bodyweight</td></tr>`).join('');
    const first = rows[0];
    return `<div class="calc-stats">${stat(LIFT_NAMES[first.k], `${bodyweightMultiple(first.v, bw).toFixed(2)} ×`, true)}${stat('Bodyweight', `${formatNumber(bw)} ${unit}`)}</div>`
      + `<div class="calc-table-wrap"><table class="calc-table is-wide"><thead><tr><th scope="col">Lift</th><th scope="col">Weight</th><th scope="col">Multiple</th></tr></thead><tbody>${items}</tbody></table></div>`
      + prompt(`${rows.map((r) => `${article(r.v) === 'an' ? 'An' : 'A'} ${formatNumber(r.v)} ${unit} ${LIFT_NAMES[r.k].toLowerCase()} is ${bodyweightMultiple(r.v, bw).toFixed(2)} times ${article(bw)} ${formatNumber(bw)} ${unit} bodyweight`).join('. ')}.`);
  },

  repMax(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const max = num(s.max);
    if (!(max > 0)) return prompt('Enter your one-rep max.');
    if (tooHeavy(max, unit)) return prompt(TOO_HEAVY);
    const step = unit === 'lb' ? 1 : 0.5;
    const rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((r) => {
      const w = roundTo(weightForReps(max, r), step);
      return `<tr><th scope="row">${r}</th><td>${formatNumber(w)} ${unit}</td><td>${((w / max) * 100).toFixed(0)}%</td></tr>`;
    }).join('');
    const five = roundTo(weightForReps(max, 5), step);
    return `<div class="calc-stats">${stat('5-rep max', `${formatNumber(five)} ${unit}`, true)}${stat('1-rep max', `${formatNumber(max)} ${unit}`)}</div>`
      + prompt(`From ${article(max)} ${formatNumber(max)} ${unit} max, you could usually lift about ${formatNumber(five)} ${unit} for 5 reps, close to failure. It is an estimate from the Epley formula, so use the table as a guide.`)
      + `<div class="calc-table-wrap"><table class="calc-table"><caption>Rep maxes from ${formatNumber(max)} ${unit}</caption><thead><tr><th scope="col">Reps</th><th scope="col">Weight</th><th scope="col">% of max</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  },

  trainingMax(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const max = num(s.max), pct = num(s.percent);
    if (!(max > 0)) return prompt('Enter your max.');
    if (!(pct >= 50 && pct <= 100)) return prompt('Enter a percentage from 50 to 100. Many programs use 85 to 95.');
    if (tooHeavy(max, unit)) return prompt(TOO_HEAVY);
    const tm = roundTo(trainingMax(max, pct), unit === 'lb' ? 1 : 0.5);
    return `<div class="calc-stats">${stat('Training max', `${formatNumber(tm)} ${unit}`, true)}${stat('Of your max', `${formatNumber(pct)}%`)}</div>`
      + prompt(`${formatNumber(pct)}% of ${article(max)} ${formatNumber(max)} ${unit} max is a training max of ${formatNumber(tm)} ${unit}. Work out your percentages from that number instead of your true max.`);
  },

  averageIntensity(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const max = num(s.max);
    const rows = [1, 2, 3, 4, 5].map((i) => ({ weight: num(s[`w${i}`]), reps: Math.round(num(s[`r${i}`])) }));
    if (rows.some((r) => tooHeavy(r.weight, unit) || r.reps > 500)) return prompt(TOO_HEAVY);
    const t = averageIntensity(rows, max);
    if (!t) return prompt('Enter at least one weight and the reps you did at it.');
    const stats = stat('Average weight', `${formatNumber(roundTo(t.average, 0.1))} ${unit}`, true) + (t.intensity ? stat('Average intensity', `${t.intensity.toFixed(0)}% of max`) : stat('Total reps', String(t.reps)));
    return `<div class="calc-stats">${stats}</div>`
      + prompt(`Across ${t.reps} reps, the average weight is ${formatNumber(roundTo(t.average, 0.1))} ${unit}, a volume load of ${formatNumber(t.volume)} ${unit}.${t.intensity ? ` That is an average intensity of ${t.intensity.toFixed(0)}% of ${article(max)} ${formatNumber(max)} ${unit} max.` : ' Add your max to see the average intensity.'}`);
  },

  sinclairClasses(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const k = unit === 'lb' ? KG_PER_LB : 1;
    const total = num(s.total);
    if (!(total > 0)) return prompt('Enter your total.');
    if (tooHeavy(total, unit)) return prompt(TOO_HEAVY);
    const rows = sinclairAtClasses(s.sex, total * k);
    const best = rows.reduce((a, b) => (b.score > a.score ? b : a));
    const who = s.sex === 'women' ? "women's" : "men's";
    const body = rows.map((r) => `<tr><th scope="row">${r.limit} kg</th><td>${r.score.toFixed(1)}</td></tr>`).join('');
    return `<div class="calc-stats">${stat('Highest', `${best.score.toFixed(1)} at ${best.limit} kg`, true)}${stat('Total', `${formatNumber(total)} ${unit}`)}</div>`
      + prompt(`${article(total) === 'an' ? 'An' : 'A'} ${formatNumber(total)} ${unit} total, if lifted at each ${who} category limit, scores from ${rows[rows.length - 1].score.toFixed(1)} at ${rows[rows.length - 1].limit} kg up to ${best.score.toFixed(1)} at ${best.limit} kg. It shows what the same total is worth at each size, not whether you could lift it there.`)
      + `<div class="calc-table-wrap"><table class="calc-table"><caption>Sinclair total at each limit</caption><thead><tr><th scope="col">Bodyweight</th><th scope="col">Sinclair total</th></tr></thead><tbody>${body}</tbody></table></div>`;
  },

  backOff(s) {
    const unit = s.unit === 'lb' ? 'lb' : 'kg';
    const top = num(s.top), drop = num(s.drop), count = Math.round(num(s.count));
    if (!(top > 0)) return prompt('Enter the weight of your top set.');
    if (!(drop >= 1 && drop <= 20)) return prompt('Enter a drop from 1% to 20% per set.');
    if (!(count >= 1 && count <= 8)) return prompt('Enter 1 to 8 back-off sets.');
    if (tooHeavy(top, unit)) return prompt(TOO_HEAVY);
    const sets = backOffSets(top, drop, count, unit === 'lb' ? 5 : 1);
    if (!sets.length) return prompt('Those drops run below zero. Use a smaller drop or fewer sets.');
    const rows = sets.map((r, i) => `<tr><th scope="row">${i + 1}</th><td>${formatNumber(r.weight)} ${unit}</td><td>${formatNumber(r.pct)}%</td></tr>`).join('');
    return `<div class="calc-stats">${stat('First back-off', `${formatNumber(sets[0].weight)} ${unit}`, true)}${stat('Last back-off', `${formatNumber(sets[sets.length - 1].weight)} ${unit}`)}</div>`
      + prompt(`After ${article(top)} ${formatNumber(top)} ${unit} top set, drop ${formatNumber(drop)}% each set: ${sets.map((r) => `${formatNumber(r.weight)}`).join(', ')} ${unit}. Weights are rounded to the nearest ${unit === 'lb' ? '5 lb' : '1 kg'}.`)
      + `<div class="calc-table-wrap"><table class="calc-table"><caption>Back-off sets</caption><thead><tr><th scope="col">Set</th><th scope="col">Weight</th><th scope="col">Of top set</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  },

  ratios(s) {
    const items = RATIOS.map((def) => {
      const top = num(s[def.top]), bottom = num(s[def.bottom]);
      if (!(top > 0) || !(bottom > 0)) return '';
      const value = top / bottom;
      const c = classifyRatio(def, value);
      return `<li class="ratio-item is-${c.status}"><div class="ratio-head"><span class="ratio-name">${esc(def.name)}</span><span class="ratio-value">${value.toFixed(2)}</span></div>`
        + `<div class="ratio-range">Usual range ${def.min.toFixed(2)} to ${def.max.toFixed(2)}</div>${statusLine(c, def)}</li>`;
    }).filter(Boolean);
    if (!items.length) return prompt('Enter at least two lifts that go together, such as your snatch and your clean and jerk.');
    return `<ul class="ratio-list">${items.join('')}</ul>`;
  },
};

const STATUS_WORD = { ideal: 'In the usual range', caution: 'Just outside the usual range', off: 'Outside the usual range' };
function statusLine(c, def) {
  const advice = c.status === 'ideal' ? 'Balanced. Keep training both.' : def[c.side];
  return `<p class="calc-status is-${c.status}"><strong>${STATUS_WORD[c.status]}.</strong> ${esc(advice)}</p>`;
}

export { LIFT_NAMES };
