// What each calculator shows for a set of inputs, as an HTML string. One copy,
// used twice: scripts/calculators/build.mjs bakes the worked example into the
// page (so search engines, AI crawlers and visitors without JavaScript see a real
// answer), and main.js redraws it as the visitor types. Because both call the
// same function, the baked answer and the live one can never disagree.
import {
  sinclairCoefficient, KG_PER_LB, oneRepMax, ONE_RM_FORMULAS, roundTo, platesPerSide, plateText,
  formatNumber, BARS, RATIOS, LIFT_NAMES, classifyRatio, snatchPercentOfCJ, percentageChart,
  totalForSinclair, ROBI_CLASSES, robiPoints, ROBI_AS_OF, prilepinZone, prilepinSchemes, attemptLadder, convertWeight,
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
    const cls = ROBI_CLASSES.find((c) => c.id === s.cls) ?? ROBI_CLASSES[3];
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
