// Writes the free calculator pages: site/calculators/index.html (the hub) and
// site/calculators/<slug>/index.html, one per calculator.
//
// Why generated static HTML, not React routes: these pages exist to be found by
// search engines and quoted by AI answer engines, and most of those crawlers do
// not run JavaScript. So every page is complete HTML: the answer-first
// paragraph, a worked example already calculated (by the same render function
// the browser uses), the formula, a reference table, the FAQ and the JSON-LD.
// main.js only makes the calculator live on top of that.
//
// Run by `npm run build` before Vite, so the pages always match this file and
// math.js; the output is committed too, so `npm run dev` serves them and a
// reviewer can read them. `node scripts/calculators/build.mjs --check` fails if
// the committed pages are stale.
//
// Writing rules (CLAUDE.md, PRODUCT.md): no em or en dashes, nothing the app
// does not ship, no Olympic or IWF marks beyond descriptive text, ranges called
// rough guides, training numbers called estimates.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../../src/config.js';
import { results, barOptions, plateFields, esc } from '../../src/calculators/render.js';
import {
  SINCLAIR, sinclairCoefficient, RATIOS, LIFT_NAMES, PLATES, CHART_PERCENTAGES, formatNumber,
  KG_PER_LB, totalForSinclair, splitTotal, repsAtPercent, equivalentTotal, weightForReps, trainingMax, backOffSets, roundTo, WARMUP_LADDERS, WEIGHT_CLASS_LIMITS, warmUpRamp, platesPerSide, plateText, ROBI_CLASSES, ROBI_AS_OF, ROBI_EXPONENT, PRILEPIN, attemptLadder, convertWeight,
} from '../../src/calculators/math.js';
import { APP_RELEASE, released } from '../../../tools/release.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const siteDir = resolve(here, '../..');
const ORIGIN = 'https://barforgeweightlifting.com';
const UPDATED = '2026-12-01';
const UPDATED_TEXT = 'December 2026';

// The app stills the pages show, with their alt text, from the data file for the
// release being built (the same choice vite.config.js makes for the homepage).
const stillsFile = readdirSync(resolve(siteDir, 'src/data'))
  .map((f) => f.match(/^stills\.(\d+(?:\.\d+)*)\.json$/))
  .filter((m) => m && released(m[1]))
  .sort((a, b) => a[1].localeCompare(b[1], undefined, { numeric: true }))
  .pop();
if (!stillsFile) throw new Error(`no stills data for APP_RELEASE ${APP_RELEASE}`);
const STILLS = JSON.parse(readFileSync(resolve(siteDir, 'src/data', stillsFile[0]), 'utf8'));
function still(id) {
  const s = STILLS[id]?.stills?.[0];
  if (!s) throw new Error(`still ${id} is not in ${stillsFile[0]}`);
  return s;
}

const TRAINING_NOTE = 'These numbers are estimates for general information, not coaching or medical advice. Train within your ability, and stop if something hurts.';

// Field helpers for the forms. Every input has a visible label and a 56px
// target (chalky hands, PRODUCT.md).
const numberField = (name, label, value, opts = {}) =>
  `<label class="calc-field${opts.wide ? ' is-wide' : ''}"><span>${label}</span><input type="number" name="${name}" inputmode="decimal" min="0" step="${opts.step ?? 'any'}" value="${value}"${opts.placeholder ? ` placeholder="${opts.placeholder}"` : ''}></label>`;
const unitField = (value = 'kg') =>
  `<label class="calc-field is-unit"><span>Unit</span><select name="unit"><option value="kg"${value === 'kg' ? ' selected' : ''}>kg</option><option value="lb"${value === 'lb' ? ' selected' : ''}>lb</option></select></label>`;
const segmented = (name, legend, options, value) =>
  `<fieldset class="calc-seg"><legend>${legend}</legend>${options.map(([v, l]) =>
    `<label><input type="radio" name="${name}" value="${v}"${v === value ? ' checked' : ''}><span>${l}</span></label>`).join('')}</fieldset>`;
const barField = (unit, value) =>
  `<label class="calc-field is-wide"><span>Bar</span><select name="bar">${barOptions(unit, value)}</select></label>`;

// The calculators, in the order the hub lists them.
const CALCULATORS = [
  {
    slug: 'sinclair',
    calc: 'sinclair',
    name: 'Sinclair calculator',
    group: 'Competition',
    line: 'Score your total for your bodyweight',
    title: 'Sinclair Calculator for Weightlifting',
    description: 'Free Sinclair calculator: enter bodyweight and total for your Sinclair score and coefficient. Men and women, kg or lb. IWF 2021-2024 coefficients.',
    lead: 'A Sinclair total adjusts a weightlifting total for bodyweight, so lifters of different sizes can be compared on one scale. Enter your bodyweight and your total (best snatch plus best clean and jerk) to get your Sinclair score.',
    meta: `Uses the ${SINCLAIR.cycle} coefficients, the latest set confirmed. Same math as the Barforge app.`,
    example: { sex: 'men', unit: 'kg', bodyweight: '81', total: '300' },
    form: (e) => segmented('sex', 'Category', [['men', 'Men'], ['women', 'Women']], e.sex)
      + `<div class="calc-fields">${numberField('bodyweight', 'Bodyweight', e.bodyweight, { step: '0.1' })}${numberField('total', 'Total', e.total)}${unitField(e.unit)}</div>`,
    still: 'I8',
    appLine: 'The Sinclair tool in Barforge fills in your bodyweight and your best total from your own log, so the score stays current as your PRs go up.',
    how: `<p>Lighter lifters get a bigger multiplier. The coefficient tells you how much to multiply your total by to compare it with a lifter at the reference bodyweight, b.</p>
<ol>
<li>If your bodyweight is below b, the coefficient is 10 to the power of A × (log10(bodyweight ÷ b))².</li>
<li>If your bodyweight is b or more, the coefficient is 1.</li>
<li>Sinclair total = your total × the coefficient.</li>
</ol>
<dl class="calc-consts">
<div><dt>Men</dt><dd>A = ${SINCLAIR.men.a}, b = ${SINCLAIR.men.b} kg</dd></div>
<div><dt>Women</dt><dd>A = ${SINCLAIR.women.a}, b = ${SINCLAIR.women.b} kg</dd></div>
</dl>
<p><strong>Worked example.</strong> An 81 kg man with a 300 kg total: log10(81 ÷ 193.609) is -0.3784. Squared, that is 0.1432, and times A it is 0.1035. Ten to that power is a coefficient of 1.2691, so his Sinclair total is 300 × 1.2691 = 380.7.</p>`,
    table: () => {
      const rows = [];
      for (let w = 45; w <= 125; w += 5) rows.push(`<tr><th scope="row">${w} kg</th><td>${sinclairCoefficient('men', w).toFixed(4)}</td><td>${sinclairCoefficient('women', w).toFixed(4)}</td></tr>`);
      return { heading: 'Sinclair coefficient table', intro: 'The coefficient at common bodyweights. Multiply your total by the number in your column.',
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">Bodyweight</th><th scope="col">Men</th><th scope="col">Women</th></tr></thead><tbody>${rows.join('')}</tbody></table>` };
    },
    faq: [
      ['What is a good Sinclair score?', 'It depends on your level and how long you have trained. The most useful comparison is your own Sinclair over time: it rises when your total grows faster than your bodyweight.'],
      ['Why does my Sinclair go down when I gain weight?', 'A heavier bodyweight gets a smaller coefficient. If your total does not rise enough to make up for it, your Sinclair total drops.'],
      ['Is Sinclair the same as Robi points?', 'No. Sinclair scales your total to a reference bodyweight. Robi points compare your total with the world record in your bodyweight category. Barforge calculates both.'],
      ['Which Sinclair coefficients does this calculator use?', `The ${SINCLAIR.cycle} coefficients, the latest set we have confirmed. When a newer set is confirmed, this page and the app change together.`],
      ['Can I use pounds?', 'Yes. Pick lb and enter your numbers in pounds. The Sinclair total is always given in kilograms, because the coefficients are defined in kilograms.'],
    ],
  },
  {
    slug: 'one-rep-max',
    calc: 'oneRepMax',
    name: '1RM calculator',
    group: 'Training',
    line: 'Estimate your max from a lighter set',
    title: '1RM Calculator: Estimate Your One-Rep Max',
    description: 'Free 1RM calculator: enter a weight and reps to estimate your one-rep max with Epley, Brzycki, Lombardi and O\'Connor, plus training percentages.',
    lead: 'A 1RM calculator estimates the most you could lift for one rep from a heavier set of several reps. Enter the weight and the reps you did, and it gives your estimated one-rep max and the training percentages from it.',
    meta: 'Uses the Epley formula, the default in the Barforge app, with three others for comparison. Most accurate from sets of 2 to 6 reps.',
    example: { unit: 'kg', weight: '100', reps: '5' },
    form: (e) => `<div class="calc-fields">${numberField('weight', 'Weight lifted', e.weight)}<label class="calc-field"><span>Reps</span><select name="reps">${Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}"${String(i + 1) === e.reps ? ' selected' : ''}>${i + 1}</option>`).join('')}</select></label>${unitField(e.unit)}</div>`,
    still: 'G1',
    appLine: 'Barforge estimates your max from any set you log, saves it as a PR if you want, and loads every program percentage off it.',
    how: `<p>Each formula turns a set of several reps into an estimated single. They agree closely at low reps and drift apart as reps go up, which is why a set of 2 to 6 reps gives the most useful estimate.</p>
<ul>
<li><strong>Epley:</strong> weight × (1 + reps ÷ 30)</li>
<li><strong>Brzycki:</strong> weight × 36 ÷ (37 - reps)</li>
<li><strong>Lombardi:</strong> weight × reps to the power of 0.10</li>
<li><strong>O'Connor:</strong> weight × (1 + 0.025 × reps)</li>
</ul>
<p>A single is already a one-rep max, so at 1 rep every formula gives the weight itself.</p>
<p><strong>Worked example.</strong> 100 kg for 5 reps with Epley: 100 × (1 + 5 ÷ 30) = 116.7, so about 117 kg.</p>`,
    table: () => {
      const reps = [2, 3, 4, 5, 6, 8, 10];
      const rows = reps.map((r) => `<tr><th scope="row">${r} reps</th><td>${(100 / (1 + r / 30)).toFixed(0)}%</td></tr>`).join('');
      return { heading: 'Reps and percentage of max', intro: 'Roughly what share of your one-rep max you can lift for a given number of reps, by the Epley formula. Read it the other way to pick a weight for a set.',
        html: `<table class="calc-table"><thead><tr><th scope="col">Reps</th><th scope="col">Percent of 1RM</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['How accurate is a 1RM calculator?', 'It is an estimate. It is closest for sets of 2 to 6 reps taken close to failure, and less reliable for high-rep sets. For the snatch and the clean and jerk, technique limits a heavy single more than a formula can know, so treat the number as a guide.'],
      ['Which 1RM formula is best?', 'No formula is right for everyone. Epley is the most widely used and is the one the Barforge app uses by default. The table shows all four so you can see how much they differ for your set.'],
      ['Should I use this for the snatch and clean and jerk?', 'It works best for strength lifts like squats and pulls. For the classic lifts, a recent heavy single in training is a better max to work from.'],
      ['How do I use my estimated max?', 'Use it to set training weights. The percentages under the result, or the percentage chart calculator, turn it into the weights for each set.'],
    ],
    note: TRAINING_NOTE,
  },
  {
    slug: 'barbell-plates',
    calc: 'plates',
    name: 'Barbell plate calculator',
    group: 'Lift balance and loading',
    line: 'Which plates go on each side',
    title: 'Barbell Plate Calculator: Plates Per Side',
    description: 'Free barbell plate calculator: enter a target weight to see the plates for each side, kg or lb, on a 20, 15 or 10 kg bar or a 45 lb bar.',
    lead: 'A barbell plate calculator tells you which plates to put on each side of the bar to reach a target weight. Enter the weight and your bar, and it lists the plates for one side, largest first.',
    meta: 'Uses a weightlifting competition set in kg (25 down to 0.5 kg change plates) or a standard lb set. Never loads more than the target.',
    example: { unit: 'kg', target: '100', bar: '20' },
    form: (e) => `<div class="calc-fields">${numberField('target', 'Target weight', e.target)}${unitField(e.unit)}${barField(e.unit, e.bar)}</div>`,
    still: 'I4',
    appLine: 'The Barbell Loader in Barforge uses the plates your own gym has, and every working set in your session shows its plates beside it.',
    how: `<p>Take the bar off the target, halve what is left, and fill that side with the biggest plates that fit, then the next size down. The calculator checks every combination, so a big plate never blocks an exact fit from smaller ones.</p>
<p><strong>Worked example.</strong> 100 kg on a 20 kg bar leaves 80 kg, which is 40 kg a side: one 25 and one 15.</p>
<p>If a target cannot be built exactly from the plates, the calculator loads the closest weight below it and says so.</p>`,
    table: () => {
      const rows = [60, 70, 80, 90, 100, 110, 120, 130, 140, 150].map((t) => {
        const html = results.plates({ unit: 'kg', target: String(t), bar: '20' });
        const side = html.match(/Each side<\/span><span[^>]*>([^<]*)</)?.[1] ?? '';
        return `<tr><th scope="row">${t} kg</th><td>${side}</td></tr>`;
      }).join('');
      return { heading: 'Plate loading chart, 20 kg bar', intro: `Plates for each side on a 20 kg bar with competition plates (${PLATES.kg.join(', ')} kg).`,
        html: `<table class="calc-table"><thead><tr><th scope="col">Total</th><th scope="col">Each side</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['How much does a barbell weigh?', 'A men\'s weightlifting bar weighs 20 kg and a women\'s bar 15 kg. Many gyms in the US use a 45 lb bar. Pick yours in the calculator.'],
      ['What plates are in a weightlifting set?', 'Bumper plates of 25, 20, 15 and 10 kg, a 5 kg plate, and change plates of 2.5, 2, 1.5, 1 and 0.5 kg. Each size has its own colour, so the loading is easy to check from the side.'],
      ['Why does it load less than I asked for?', 'Some targets cannot be built from the plates. With 0.5 kg as the smallest change plate, a bar moves in steps of 1 kg, so the calculator gives the closest weight below your target.'],
      ['Do the collars count?', 'Competition collars weigh 2.5 kg each. This calculator leaves them out, as most training does. If you use competition collars, take 5 kg off the target before you enter it.'],
    ],
  },
  {
    slug: 'percentage-chart',
    calc: 'percentage',
    name: 'Weightlifting percentage chart',
    group: 'Training',
    line: 'Working weights from 50 to 105 percent',
    title: 'Weightlifting Percentage Chart Calculator',
    description: 'Free weightlifting percentage chart: enter your max for working weights from 50% to 105%, rounded to loadable weights with the plates for each side.',
    lead: 'A weightlifting percentage chart turns your one-rep max into the working weights a program asks for, from 50% to 105%. Enter your max and it lists each weight, rounded to what the plates can load, with the plates for each side.',
    meta: 'Weights round down to what a competition plate set can load, so the bar never goes over the percentage.',
    example: { unit: 'kg', max: '100', bar: '20' },
    form: (e) => `<div class="calc-fields">${numberField('max', 'Your max (1RM)', e.max)}${unitField(e.unit)}${barField(e.unit, e.bar)}</div>`,
    still: 'I4',
    appLine: 'Barforge works out every set from your own maxes as you train, with the plates to load, so there is nothing to calculate between sets.',
    how: `<p>Each working weight is your max × the percentage. Programs write sets as a percentage so the same plan fits lifters of any strength, and so the weights move up when your max does.</p>
<p>The chart rounds each weight down to the nearest one your plates can build, so a set at 80% never ends up heavier than 80%.</p>
<p><strong>Worked example.</strong> With a 100 kg snatch, 80% is 80 kg: a 20 kg bar with 25 + 5 on each side.</p>`,
    table: () => {
      const rows = CHART_PERCENTAGES.map((p) => `<tr><th scope="row">${p}%</th><td>${p >= 90 ? 'Heavy singles and doubles' : p >= 80 ? 'Strength work, 2 to 3 reps' : p >= 70 ? 'Technique under load, 3 to 4 reps' : 'Warm-ups and technique, 3 to 5 reps'}</td></tr>`).join('');
      return { heading: 'What the percentages are used for', intro: 'A rough guide to how weightlifting programs use each range. Your program\'s own numbers come first.',
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">Percent</th><th scope="col">Typical use</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['Which max should I use?', 'Use a max you have lifted recently and well. An old or ground-out max makes every percentage too heavy. If you only have a set of several reps, estimate your max with the 1RM calculator first.'],
      ['Why does the chart go above 100%?', 'Some programs ask for an attempt just above your best, usually 102% to 105%, when a new max is due. Take those only when the lighter sets have moved well.'],
      ['Why is the weight a little under the exact percentage?', 'Plates come in fixed sizes, so the chart loads the closest weight it can build without going over.'],
      ['Can I use it for squats and pulls?', 'Yes. Enter the max for that lift. Pulls are often programmed off your snatch or clean and jerk max rather than their own.'],
    ],
    note: TRAINING_NOTE,
  },
  {
    slug: 'snatch-to-clean-and-jerk-ratio',
    calc: 'snatchCj',
    name: 'Snatch to clean and jerk ratio',
    group: 'Lift balance and loading',
    line: 'Is your snatch holding back your total?',
    title: 'Snatch to Clean and Jerk Ratio Calculator',
    description: 'Free snatch to clean and jerk ratio calculator: see your snatch as a percent of your clean and jerk and whether it is in the usual 78% to 83% range.',
    lead: 'Most weightlifters snatch about 78% to 83% of their clean and jerk. Enter both lifts to see your snatch to clean and jerk ratio, whether it sits in that range, and which lift is holding back your total.',
    meta: 'The usual range is a rough guide drawn from public community benchmarks, the same range the Barforge app uses.',
    example: { snatch: '100', cj: '125' },
    form: (e) => `<div class="calc-fields">${numberField('snatch', 'Best snatch', e.snatch)}${numberField('cj', 'Best clean and jerk', e.cj)}</div><p class="calc-hint">Any unit, as long as both lifts use the same one.</p>`,
    still: 'F3',
    appLine: 'Barforge watches this ratio from your own PRs and, when one lift falls behind, steers your sessions toward the work that closes the gap.',
    how: `<p>Divide your snatch by your clean and jerk and multiply by 100 to get your snatch as a percentage of your clean and jerk. Coaches also write it the other way round, as clean and jerk ÷ snatch.</p>
<p>The usual range is a snatch of about 78% to 83% of the clean and jerk, which is a clean and jerk of 1.20 to 1.28 times the snatch.</p>
<ul>
<li><strong>Above the range:</strong> the snatch is strong for your clean and jerk. Clean and jerk strength and confidence are the next gains.</li>
<li><strong>Below the range:</strong> the clean and jerk is strong for your snatch. Snatch technique and positions are the next gains.</li>
</ul>
<p><strong>Worked example.</strong> A 100 kg snatch and a 125 kg clean and jerk: 100 ÷ 125 = 80%, right in the usual range.</p>`,
    table: () => {
      const rows = [100, 120, 140, 160, 180, 200].map((cj) => `<tr><th scope="row">${cj}</th><td>${Math.ceil(cj / 1.28)} to ${Math.floor(cj / 1.2)}</td></tr>`).join('');
      return { heading: 'Snatch to match your clean and jerk', intro: 'The snatch that sits in the usual range for a given clean and jerk. Works in kg or lb.',
        html: `<table class="calc-table"><thead><tr><th scope="col">Clean and jerk</th><th scope="col">Snatch in the usual range</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['What is a good snatch to clean and jerk ratio?', 'A snatch of about 78% to 83% of your clean and jerk is the usual range. Outside it is common and not a fault in itself; it points to the lift with the most room to grow.'],
      ['Is my snatch too low?', 'If your snatch is under about 78% of your clean and jerk, your snatch is likely limited by technique and positions rather than strength, since your clean and jerk shows the strength is there.'],
      ['Does the ratio change with level?', 'It varies between lifters and through a career. Beginners often swing outside the range as one lift clicks before the other. Use it as a guide, not a target to hit exactly.'],
      ['What other ratios matter in weightlifting?', 'Squats against the classic lifts, power variations against the full lifts, and more. The strength ratios calculator checks ten of them at once.'],
    ],
    note: TRAINING_NOTE,
  },
  {
    slug: 'strength-ratios',
    calc: 'ratios',
    name: 'Weightlifting strength ratios',
    group: 'Lift balance and loading',
    line: 'Squats and pulls against your classic lifts',
    title: 'Weightlifting Strength Ratios Calculator',
    description: 'Free weightlifting strength ratio calculator: compare your snatch, clean and jerk, squats and power lifts with usual ranges to find your weak lift.',
    lead: 'Weightlifting strength ratios compare lifts that go together, such as your front squat and your clean, to show which one is holding the other back. Enter the lifts you know, and each pair is checked against its usual range.',
    meta: 'Ten ratios, the same ones and the same ranges the Barforge app watches. The ranges are rough guides drawn from public community benchmarks. Leave a lift empty to skip it.',
    example: { snatch: '100', cj: '125', clean: '128', frontSquat: '145', backSquat: '165', powerSnatch: '84', powerClean: '106', snatchBalance: '', overheadSquat: '' },
    form: (e) => `<div class="calc-fields is-grid">${['snatch', 'cj', 'clean', 'frontSquat', 'backSquat', 'powerSnatch', 'powerClean', 'snatchBalance', 'overheadSquat']
      .map((k) => numberField(k, LIFT_NAMES[k], e[k], { placeholder: 'Optional' })).join('')}</div><p class="calc-hint">Any unit, as long as every lift uses the same one.</p>`,
    still: 'D9',
    appLine: 'Barforge reads these ratios from your own PRs, shows them in your cycle report, and builds sessions that work on the lift that is behind.',
    how: `<p>Each ratio is one lift divided by the other. Squats and pulls build the strength; the snatch and the clean and jerk turn it into a lift. When a ratio sits outside its usual range, it points to whether strength or technique is the limiter.</p>
<p>Inside the range the two lifts are in balance. Just outside it is a lean worth watching. Further out is the clearest sign of where your next gains are.</p>
<p><strong>Worked example.</strong> A 145 kg front squat and a 128 kg clean: 145 ÷ 128 = 1.13, at the bottom of the usual 1.13 to 1.21 range, so more front squat strength would support the clean.</p>`,
    table: () => {
      const rows = RATIOS.map((r) => `<tr><th scope="row">${esc(r.name)}</th><td>${r.min.toFixed(2)} to ${r.max.toFixed(2)}</td></tr>`).join('');
      return { heading: 'Usual ranges', intro: 'Each ratio is the first lift divided by the second. Rough guides, not standards.',
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">Ratio</th><th scope="col">Usual range</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['What is the most important ratio in weightlifting?', 'The snatch to clean and jerk ratio, because both lifts make your total. After that, front squat to clean shows whether your legs or your technique limit your clean.'],
      ['How much should I front squat compared with my clean?', 'A front squat of about 1.13 to 1.21 times your clean is the usual range. Much lower suggests leg strength is the limiter; much higher suggests technique and turnover are.'],
      ['How much should I back squat compared with my snatch?', 'A snatch of about 65% to 71% of your back squat is the usual range.'],
      ['My ratios are outside the range. Is something wrong?', 'Not necessarily. Body proportions, training age and how recent your maxes are all move ratios. Use them to choose what to train next, not as a verdict.'],
    ],
    note: TRAINING_NOTE,
  },
  {
    slug: 'robi-points',
    calc: 'robi',
    name: 'Robi points calculator',
    group: 'Competition',
    line: 'Your total against the world record in your class',
    title: 'Robi Points Calculator for Weightlifting',
    description: 'Free Robi points calculator: pick your bodyweight category and enter your total to see your Robi points and your percent of the world record.',
    lead: 'Robi points score a weightlifting total against the world record in your bodyweight category, so the record scores 1000 points. Pick your category and enter your total to get your Robi points.',
    meta: `Uses ${ROBI_AS_OF}. The exponent is confirmed against the IWF Robi points calculator. Same math as the Barforge app.`,
    example: { cls: 'm79', unit: 'kg', total: '227' },
    form: (e) => `<div class="calc-fields"><label class="calc-field is-wide"><span>Bodyweight category</span><select name="cls">${['men', 'women'].map((g) => `<optgroup label="${g === 'men' ? 'Men' : 'Women'}">${ROBI_CLASSES.filter((c) => c.sex === g).map((c) => `<option value="${c.id}"${c.id === e.cls ? ' selected' : ''}>${c.label}</option>`).join('')}</optgroup>`).join('')}</select></label>${numberField('total', 'Total', e.total)}${unitField(e.unit)}</div>`,
    still: 'I9',
    appLine: 'Barforge scores your total against the world record for your class and keeps the record figures up to date, so your Robi points follow every new PR.',
    how: `<p>Robi compares you with the best total ever made in your own category, not with a reference bodyweight like Sinclair. The record scores 1000 points, and the score falls steeply as your total drops below it.</p>
<ol>
<li>Find the world-record total for your bodyweight category.</li>
<li>Divide your total by it.</li>
<li>Raise that to the power b, then multiply by 1000.</li>
</ol>
<dl class="calc-consts">
<div><dt>Exponent</dt><dd>b = log2(10) = ${ROBI_EXPONENT.toFixed(4)}</dd></div>
<div><dt>Meaning</dt><dd>Half the record scores a tenth of the points (100)</dd></div>
</dl>
<p>The exponent is the one the IWF Robi points calculator uses, checked on 1 December 2026: half the record scores exactly a tenth of the points.</p>
<p><strong>Worked example.</strong> A 227 kg total in the men's 79 kg category, where the record is 365 kg: 227 ÷ 365 = 0.622. Raised to the power ${ROBI_EXPONENT.toFixed(4)}, that is 0.206, so 206 Robi points.</p>`,
    table: () => {
      const rows = ROBI_CLASSES.map((c) => `<tr><th scope="row">${c.sex === 'women' ? 'Women' : 'Men'} ${c.label}</th><td>${c.total} kg</td><td>${c.standard ? 'World standard' : 'World record'}</td></tr>`).join('');
      return { heading: 'World-record totals used', intro: `${ROBI_AS_OF}. A class marked world standard has no athlete on record yet, so its figure is the IWF target.`,
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">Category</th><th scope="col">Total</th><th scope="col">Status</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['What are Robi points?', 'A way to score a weightlifting total against the world record in your own bodyweight category. The record scores 1000 points, and half of it scores 100.'],
      ['What is the difference between Robi and Sinclair?', 'Sinclair scales your total to a reference bodyweight using a formula. Robi compares your total with the actual record in your category. Sinclair works at any bodyweight; Robi needs a category.'],
      ['Which category do I pick?', 'The one you would compete in, by your bodyweight. If you are between categories, pick the class whose limit you weigh in at.'],
      ['Are these the official Robi points?', 'They use the same exponent as the IWF Robi points calculator, so they match it for the same total and world record. Records are the figures listed on this page; check them against the IWF if you need an official number.'],
      ['Do the records change?', 'Yes, when a record is broken or the IWF sets new weight categories. This page and the app are updated together; the date above shows which set of records this page is using.'],
    ],
  },
  {
    slug: 'meet-attempt-calculator',
    calc: 'attempts',
    name: 'Weightlifting meet attempt calculator',
    group: 'Competition',
    line: 'Openers, second and third attempts from your best lifts',
    title: 'Weightlifting Attempt Calculator: Openers',
    description: 'Free weightlifting attempt calculator: enter the snatch and clean and jerk you expect to make for your openers, second and third attempts and total.',
    lead: 'A good opener is a weight you can make even on a bad day. Enter the snatch and the clean and jerk you expect to make at the meet, and this gives you an opener, a second and a third attempt for each, and the total they add up to.',
    meta: 'The opener is 95% of your best, the same as the Barforge app uses. The second and third are a common coaching convention. Whole kilograms, because meets are weighed in kg.',
    example: { snatch: '100', cj: '125' },
    form: (e) => `<div class="calc-fields">${numberField('snatch', 'Snatch, kg', e.snatch)}${numberField('cj', 'Clean and jerk, kg', e.cj)}</div><p class="calc-hint">Use the lifts you expect to make at the meet, not a gym PR on a perfect day.</p>`,
    still: 'J1',
    appLine: "Barforge's Meet Day sets your openers from your own lifts, then runs the room with you: warm-ups, the attempt clock and the next attempt after every make or miss. Meet Day is part of Pro.",
    how: `<p>Three attempts per lift, and the plan is the same for each: start well inside what you can do, build confidence, then take a stretch third only if the first two went well.</p>
<ul>
<li><strong>Opener, 95%:</strong> a weight you could hit for a double, so a nervous day still counts.</li>
<li><strong>Second, 98%:</strong> close to your best, taken when the opener felt easy.</li>
<li><strong>Third, 101%:</strong> a small personal best, taken only if the second went up well.</li>
</ul>
<p>Weights round to whole kilograms, and each attempt is at least 1 kg above the one before, which is the rule for declaring a heavier attempt. Treat the plan as a starting point and change the second and third by how the lift before it felt.</p>
<p><strong>Worked example.</strong> A 100 kg snatch: 95% is 95 kg, 98% is 98 kg and 101% is 101 kg. A 125 kg clean and jerk gives 119, 123 and 126 kg. If all six go in, the total is 101 + 126 = 227 kg.</p>`,
    table: () => {
      const rows = [60, 70, 80, 90, 100, 110, 120, 130, 140, 150].map((b) => { const l = attemptLadder(b); return `<tr><th scope="row">${b} kg</th><td>${l[0]} kg</td><td>${l[1]} kg</td><td>${l[2]} kg</td></tr>`; }).join('');
      return { heading: 'Attempts for common bests', intro: 'The opener, second and third for a best lift, in whole kilograms. Works for either lift.',
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">Best lift</th><th scope="col">Opener</th><th scope="col">Second</th><th scope="col">Third</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['What should my opener be?', 'About 95% of what you expect to make, or a weight you could do for a double on a bad day. The opener is there to get a good lift on the board, not to prove anything.'],
      ['How big should the jumps be?', 'Small and getting smaller. Many lifters jump a few kilograms from the opener to the second and a smaller step to the third. A third that is much bigger than the second is a risk you take only when the second moved fast.'],
      ['What if I miss my opener or my second attempt?', 'Repeat the weight rather than jumping. A weight you missed once is often a make the second time. Change the plan to match how the bar moved.'],
      ['Which best should I enter?', 'The lift you expect to make on meet day, from recent training, not a one-time best. If you are unsure, enter a slightly lower number and keep the openers safe.'],
      ['Is this the same as the Barforge app?', 'The opener is. The app sets openers at 95% of your own lift, and this page uses the same figure. The second and third attempts here are a common coaching convention, not a Barforge rule.'],
    ],
    note: TRAINING_NOTE,
  },
  {
    slug: 'sinclair-total-needed',
    calc: 'sinclairTarget',
    name: 'Sinclair total needed calculator',
    group: 'Competition',
    line: 'The total you need for a Sinclair target',
    title: 'Sinclair Target Calculator: Total Needed',
    description: 'Free reverse Sinclair calculator: enter your bodyweight and the Sinclair total you want to see the weightlifting total you need. Men and women, kg or lb.',
    lead: 'This is the Sinclair calculator in reverse. Enter your bodyweight and the Sinclair total you are aiming for, and it tells you the weightlifting total you need to lift to get there.',
    meta: `Uses the ${SINCLAIR.cycle} coefficients, the same as the Sinclair calculator. The total is rounded up so you reach the target.`,
    example: { sex: 'men', unit: 'kg', bodyweight: '81', target: '400' },
    form: (e) => segmented('sex', 'Category', [['men', 'Men'], ['women', 'Women']], e.sex)
      + `<div class="calc-fields">${numberField('bodyweight', 'Bodyweight', e.bodyweight, { step: '0.1' })}${numberField('target', 'Target Sinclair total', e.target)}${unitField(e.unit)}</div>`,
    still: 'I8',
    appLine: 'Barforge shows your Sinclair total from your own best lifts and bodyweight, so you can see how far you are from the score you want.',
    how: `<p>Your Sinclair total is your total multiplied by a bodyweight coefficient. To find the total you need, divide the target by that coefficient.</p>
<ol>
<li>Work out the coefficient for your bodyweight, as on the Sinclair calculator.</li>
<li>Divide your target Sinclair total by the coefficient.</li>
<li>Round up to a whole kilogram, so the total is enough.</li>
</ol>
<p>The coefficient depends on bodyweight, so the total you need changes if you move up or down a class. At or above ${SINCLAIR.men.b} kg for men and ${SINCLAIR.women.b} kg for women the coefficient is 1.</p>
<p><strong>Worked example.</strong> An 81 kg man aiming for a Sinclair total of 400: his coefficient is 1.2691, and 400 ÷ 1.2691 = 315.2, so he needs a total of 316 kg.</p>`,
    table: () => {
      const bw = { men: [61, 67, 73, 81, 89, 96, 102, 109], women: [49, 55, 59, 64, 71, 76, 81, 87] };
      const targets = [300, 350, 400];
      const tbl = (sex) => `<table class="calc-table is-wide"><caption>${sex === 'men' ? 'Men' : 'Women'}</caption><thead><tr><th scope="col">Bodyweight</th>${targets.map((t) => `<th scope="col">Sinclair ${t}</th>`).join('')}</tr></thead><tbody>${bw[sex].map((w) => `<tr><th scope="row">${w} kg</th>${targets.map((t) => `<td>${Math.ceil(totalForSinclair(sex, w, t) - 1e-9)} kg</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      return { heading: 'Totals needed for common Sinclair targets', intro: 'The total, in kilograms, for a Sinclair of 300, 350 and 400 at common bodyweights.', html: `${tbl('men')}${tbl('women')}` };
    },
    faq: [
      ['What total do I need for a Sinclair of 400?', 'It depends on your bodyweight. A man at 81 kg needs about 316 kg; at 96 kg he needs about 372 kg. The table lists common bodyweights, and the calculator handles any weight.'],
      ['Why does the total I need change with bodyweight?', 'Lighter lifters get a bigger coefficient, so they need a smaller total for the same Sinclair score.'],
      ['Which bodyweight should I use?', 'The one you will weigh in at. If you are cutting or gaining, run it at both to see what each weight demands.'],
      ['Which coefficients does it use?', `The ${SINCLAIR.cycle} coefficients, the same as the Sinclair calculator and the Barforge app.`],
    ],
  },
  {
    slug: 'prilepin-chart',
    calc: 'prilepin',
    name: "Prilepin's chart calculator",
    group: 'Training',
    line: 'Sets and reps that fit an intensity zone',
    title: 'Prilepin\'s Chart Calculator: Sets and Reps',
    description: 'Free Prilepin chart calculator: enter your max and an intensity for the working weight, reps per set, optimal total reps and sets that fit the zone.',
    lead: "Prilepin's chart gives the number of reps worth doing at each intensity, so a session builds strength without grinding. Enter your max and the percentage you are training at, and it gives the weight, the reps per set and the sets that fit.",
    meta: "These are the Barforge zones, the app's own calibration of Prilepin's chart. The middle bands differ from the published chart. Estimates, not a prescription.",
    example: { unit: 'kg', max: '100', percent: '80' },
    form: (e) => `<div class="calc-fields">${numberField('max', 'Your max (1RM)', e.max)}${numberField('percent', 'Intensity, %', e.percent, { step: '1' })}${unitField(e.unit)}</div>`,
    still: 'B1',
    appLine: 'Barforge builds your sets inside these zones, so a heavy day stays heavy and a volume day stays short of grinding. It reads the weights off your own maxes.',
    how: `<p>Prilepin's chart is a table of how many reps per set and how many total reps are productive at each percentage of your max. Heavier means fewer reps per set and fewer reps overall. Past the top of a zone, the extra reps cost more recovery than they return.</p>
<p>This page uses the Barforge zones. They follow Prilepin's idea but are the app's own calibration, so the 75 to 85% band and its total reps are drawn at different edges than the published chart. If you follow a coach's chart, use theirs.</p>
<ol>
<li>Working weight = your max × the intensity.</li>
<li>Find the zone your intensity falls in.</li>
<li>Pick reps per set from the zone's range, and sets so the total lands near the optimal reps.</li>
</ol>
<p><strong>Worked example.</strong> A 100 kg max at 80% is 80 kg. That is in the 75 to 85% zone: 2 to 4 reps per set, about 18 reps in total. Six sets of 3 gives exactly 18.</p>`,
    table: () => {
      const rows = PRILEPIN.map((z) => `<tr><th scope="row">${z.low}-${z.high}%</th><td>${z.reps[0]}-${z.reps[1]}</td><td>${z.optimal}</td><td>${z.range[0]}-${z.range[1]}</td></tr>`).join('');
      return { heading: 'The Barforge zones', intro: 'Reps per set, optimal total reps and the total range for each intensity zone.',
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">Intensity</th><th scope="col">Reps per set</th><th scope="col">Optimal total</th><th scope="col">Total range</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ["What is Prilepin's chart?", 'A table from Russian weightlifting coach A. S. Prilepin that links intensity to the reps worth doing: how many per set, how many in total. It is used to set training volume.'],
      ['Is this the published Prilepin chart?', "No. It is the Barforge app's own version, with the 75 to 85% band and its total reps drawn differently. The idea is the same. If your coach gives you the published chart, follow that."],
      ['How many sets should I do?', 'Enough to land near the optimal total. The sets table works it out for the intensity you enter. Stay within the total range, and drop to the lower end when you are tired.'],
      ['What about work below 55%?', 'It is not capped by the chart. Use it for warm-ups and technique, where the limit is quality, not volume.'],
    ],
    note: TRAINING_NOTE,
  },
  {
    slug: 'kg-to-lb-weightlifting',
    calc: 'convert',
    name: 'kg to lb converter for weightlifting',
    group: 'Lift balance and loading',
    line: 'Convert, then see what the bar can load',
    title: 'kg to lb Converter for Weightlifting',
    description: 'Free kg to lb and lb to kg converter for lifters: convert a barbell weight and see the closest weight the plates can load, with plates per side.',
    lead: 'Converting a barbell weight is easy. Loading it is not, because plates do not come in every size. Enter a weight in kilograms or pounds and get the exact conversion plus the closest weight you can build on the bar, with the plates for each side.',
    meta: 'Uses 1 kg = 2.20462 lb. The loadable weight never goes over the converted weight. Competition kg plates and a 45 lb bar.',
    example: { direction: 'kg', weight: '100' },
    form: (e) => segmented('direction', 'Convert from', [['kg', 'Kilograms to pounds'], ['lb', 'Pounds to kilograms']], e.direction)
      + `<div class="calc-fields">${numberField('weight', 'Weight', e.weight, { step: '0.1' })}</div>`,
    still: 'I4',
    appLine: 'Barforge works in kg or lb, whichever you pick, and shows the plates to load for every set, so a program written in one unit still loads in yours.',
    how: `<p>One kilogram is 2.20462 pounds, and one pound is 0.45359 kilograms. Multiply to convert, then check what the plates can build, since a 100 kg bar is 220.46 lb but you can only load 220 lb.</p>
<ul>
<li><strong>kg to lb:</strong> pounds = kilograms × 2.20462</li>
<li><strong>lb to kg:</strong> kilograms = pounds × 0.45359</li>
</ul>
<p>The loadable figure is the heaviest weight the plates can make without going over, on a 20 kg bar for kilograms or a 45 lb bar for pounds.</p>
<p><strong>Worked example.</strong> 100 kg is 220.46 lb. On a 45 lb bar the closest weight you can load without going over is 220 lb: 45 + 35 + 5 + 2.5 on each side.</p>`,
    table: () => {
      const rows = [20, 40, 60, 80, 100, 120, 140, 160, 180, 200].map((kg) => { const c = convertWeight(kg, 'kg'); return `<tr><th scope="row">${kg} kg</th><td>${formatNumber(Math.round(c.exact * 100) / 100)} lb</td><td>${c.load ? formatNumber(c.load.loaded) + ' lb' : '-'}</td></tr>`; }).join('');
      return { heading: 'Common barbell weights in kg and lb', intro: 'The exact conversion and the closest loadable weight in pounds, on a 45 lb bar.',
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">Kilograms</th><th scope="col">Pounds</th><th scope="col">Loadable in lb</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['How many pounds is 100 kg?', '100 kg is 220.46 lb. The closest you can load without going over is 220 lb.'],
      ['How many kg is 225 lb?', '225 lb, the two-plate bench and squat benchmark, is 102.06 kg.'],
      ['Is a 45 lb bar the same as a 20 kg bar?', 'Nearly. A 20 kg bar is 44.09 lb, so a 45 lb bar is slightly heavier. For heavy lifts, a kilogram bar and a pound bar differ by about 1 lb.'],
      ['Why can I not load the exact converted weight?', 'Plates come in fixed sizes. The calculator shows the closest weight you can build without going over, and the plates for each side.'],
    ],
  },
  {
    slug: 'weightlifting-total-calculator',
    calc: 'total',
    name: 'Weightlifting total calculator',
    group: 'Competition',
    line: 'Add your snatch and clean and jerk',
    title: 'Weightlifting Total Calculator',
    description: 'Free weightlifting total calculator: add your best snatch and clean and jerk for your total, and your Sinclair total if you add your bodyweight.',
    lead: 'In weightlifting your total is your best snatch plus your best clean and jerk. Enter both lifts to get your total, and add your bodyweight to see your Sinclair total too.',
    meta: `Sinclair uses the ${SINCLAIR.cycle} coefficients, the same as the Barforge app. Bodyweight is optional.`,
    example: { sex: 'men', unit: 'kg', snatch: '100', cj: '125', bodyweight: '81' },
    form: (e) => segmented('sex', 'Category (for Sinclair)', [['men', 'Men'], ['women', 'Women']], e.sex)
      + `<div class="calc-fields">${numberField('snatch', 'Best snatch', e.snatch)}${numberField('cj', 'Best clean and jerk', e.cj)}${numberField('bodyweight', 'Bodyweight (optional)', e.bodyweight, { step: '0.1', placeholder: 'Optional' })}${unitField(e.unit)}</div>`,
    still: 'G1',
    appLine: 'Barforge keeps your total on top of your PR tracker and updates it whenever you set a new snatch or clean and jerk record.',
    how: `<p>Your total is the sum of your best successful snatch and your best successful clean and jerk in the same competition. If you miss all three attempts in either lift, there is no total.</p>
<ol>
<li>Total = best snatch + best clean and jerk.</li>
<li>With bodyweight, Sinclair total = total × the Sinclair coefficient for that bodyweight.</li>
</ol>
<p><strong>Worked example.</strong> A 100 kg snatch and a 125 kg clean and jerk make a 225 kg total. At 81 kg bodyweight the Sinclair coefficient is 1.2691, so the Sinclair total is 225 × 1.2691 = 285.6.</p>`,
    table: () => {
      const rows = [150, 200, 250, 300, 350, 400].map((t) => { const sn = Math.round(t / 2.24); return `<tr><th scope="row">${t} kg</th><td>${sn} kg</td><td>${t - sn} kg</td></tr>`; }).join('');
      return { heading: 'A typical split of a total', intro: 'How a total usually divides when the clean and jerk is about 1.24 times the snatch, the middle of the usual range. A rough guide.',
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">Total</th><th scope="col">Snatch</th><th scope="col">Clean and jerk</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['How do you calculate a weightlifting total?', 'Add your best successful snatch to your best successful clean and jerk from the same competition.'],
      ['What if I miss every attempt in one lift?', 'Then there is no total for that competition. A lifter needs at least one good snatch and one good clean and jerk.'],
      ['Can I use training lifts?', 'Yes, for a training total. Use lifts you would be happy to take in competition, and note that a meet total is set by the day.'],
      ['What does the Sinclair total add?', 'It scales your total for bodyweight so lifters of different sizes can be compared. See the Sinclair calculator for how it works.'],
    ],
  },
  {
    slug: 'weight-class-finder',
    calc: 'weightClass',
    name: 'Weightlifting weight class finder',
    group: 'Competition',
    line: 'Which category does your bodyweight fall in',
    title: 'Weightlifting Weight Class Finder',
    description: 'Free weightlifting weight class finder: enter your bodyweight for your senior IWF category, how far under the limit you are and the class below.',
    lead: 'Weightlifting is competed in bodyweight categories. Enter your bodyweight and this shows which senior category you fall in, how far you are under its limit and where the category below begins.',
    meta: 'Senior categories in force from 1 June 2025, as listed in the Barforge app. Youth and junior age-group categories can differ.',
    example: { sex: 'men', unit: 'kg', bodyweight: '81' },
    form: (e) => segmented('sex', 'Category', [['men', 'Men'], ['women', 'Women']], e.sex)
      + `<div class="calc-fields">${numberField('bodyweight', 'Bodyweight', e.bodyweight, { step: '0.1' })}${unitField(e.unit)}</div>`,
    still: 'J5',
    appLine: 'Barforge lets you pick a target category for a meet and plans the weeks back from the meet date, so you can see what the weigh-in asks of you.',
    how: `<p>A lifter competes in the lightest category whose limit they weigh at or under. A lifter heavier than the top limit competes in the plus category, which has no upper limit.</p>
<ol>
<li>Find the first category limit that is at or above your bodyweight.</li>
<li>That is your category. If you are heavier than every limit, you are in the plus category.</li>
</ol>
<p>Weigh-in is done in kilograms, so pounds are converted first.</p>
<p><strong>Worked example.</strong> A man at 81 kg is over the 79 kg limit and under the 88 kg limit, so he competes in the 88 kg category, 7 kg under the limit.</p>`,
    table: () => {
      const rows = (g) => WEIGHT_CLASS_LIMITS[g].map((l, i, a) => `<tr><th scope="row">${l} kg</th><td>${i === 0 ? 'Up to ' + l : 'Over ' + a[i - 1] + ' up to ' + l} kg</td><td>${(l / KG_PER_LB).toFixed(1)} lb</td></tr>`).join('')
        + `<tr><th scope="row">+${WEIGHT_CLASS_LIMITS[g].at(-1)} kg</th><td>Over ${WEIGHT_CLASS_LIMITS[g].at(-1)} kg</td><td>No limit</td></tr>`;
      const tbl = (g, t) => `<table class="calc-table is-wide"><caption>${t}</caption><thead><tr><th scope="col">Category</th><th scope="col">Bodyweight</th><th scope="col">Limit in lb</th></tr></thead><tbody>${rows(g)}</tbody></table>`;
      return { heading: 'Senior weight categories', intro: 'The senior categories in force from 1 June 2025. Youth and junior categories can differ.', html: tbl('men', 'Men') + tbl('women', 'Women') };
    },
    faq: [
      ['What are the weightlifting weight classes?', 'For men: 60, 65, 71, 79, 88, 94 and 110 kg, then +110 kg. For women: 48, 53, 58, 63, 69 and 77 kg and 86 kg, then +86 kg. These are the senior categories from 1 June 2025.'],
      ['What if I weigh exactly the limit?', 'You qualify for that category. The limit is the most you may weigh.'],
      ['Are youth and junior categories the same?', 'Not always. Age-group categories can differ from the senior ones. Check the rules of the meet you are entering.'],
      ['When do I weigh in?', 'On the day of competition, shortly before your session. The meet rules give the exact time and procedure, so read them before you travel.'],
    ],
  },
  {
    slug: 'barbell-weight-calculator',
    calc: 'barbellWeight',
    name: 'Barbell weight calculator',
    group: 'Lift balance and loading',
    line: 'Add up the plates on the bar',
    title: 'Barbell Weight Calculator: Total on the Bar',
    description: 'Free barbell weight calculator: pick the bar and the plates on each side to see the total weight on the bar. kg or lb, competition plates.',
    lead: 'Counting plates by eye is how loads get misread. Pick your bar and enter how many of each plate are on each side, and this adds it up to the total on the bar.',
    meta: 'Competition kg plates (25 to 0.5 kg) or lb plates (45 to 2.5 lb). Enter the plates on one side only; the other side is assumed to match.',
    example: { unit: 'kg', bar: '20', p_25: '2', p_10: '1' },
    form: (e) => {
      const unit = e.unit;
      const counts = Object.fromEntries(PLATES[unit].map((p) => [p, e[`p_${String(p).replace('.', '_')}`] ?? 0]));
      return `<div class="calc-fields">${unitField(unit)}${barField(unit, e.bar)}</div><p class="calc-hint">Plates on each side of the bar:</p><div id="plate-fields" class="calc-fields is-grid">${plateFields(unit, counts)}</div>`;
    },
    still: 'I4',
    appLine: 'Barforge does the opposite for you: give it a weight and its Barbell Loader shows the bar and the plates to load, so you never add up plates by hand.',
    how: `<p>The weight on a bar is the bar plus the plates on both sides. Because both sides carry the same plates, you add up one side, double it and add the bar.</p>
<ol>
<li>Add the plates on one side.</li>
<li>Double that, for both sides.</li>
<li>Add the weight of the bar.</li>
</ol>
<p><strong>Worked example.</strong> A 20 kg bar with 25 + 25 + 10 on each side: 25 + 25 + 10 = 60 per side, so 20 + 2 × 60 = 140 kg.</p>`,
    table: () => {
      const rows = [60, 80, 100, 120, 140, 160, 180, 200].map((t) => { const sol = platesPerSide(t, 20, 'kg'); return `<tr><th scope="row">${t} kg</th><td>${esc(plateText(sol.plates))}</td></tr>`; }).join('');
      return { heading: 'Common loads on a 20 kg bar', intro: 'The plates on each side for common total weights, with competition kg plates.',
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">Total</th><th scope="col">Plates each side</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['How much does a barbell weigh?', 'A standard men\'s weightlifting bar is 20 kg (44 lb) and a women\'s bar is 15 kg (33 lb). A common gym bar is 45 lb. Check your bar if it matters.'],
      ['Do collars count?', 'Competition collars weigh 2.5 kg each, 5 kg a pair. Training clips are much lighter. Add them in yourself if you want an exact total; this calculator leaves them out.'],
      ['How do I find the plates for a target weight?', 'Use the barbell plate calculator: enter the weight you want and it lists the plates for each side.'],
      ['Why are the sides assumed to match?', 'A balanced bar is loaded the same on both sides. The calculator doubles the side you enter.'],
    ],
  },
  {
    slug: 'warm-up-calculator',
    calc: 'warmup',
    name: 'Weightlifting warm-up calculator',
    group: 'Training',
    line: 'The ramp up to your first working set',
    title: 'Weightlifting Warm-Up Calculator',
    description: 'Free weightlifting warm-up calculator: enter your first working weight for the warm-up sets for the snatch, clean and jerk, or squat and pull.',
    lead: 'A warm-up ramp takes you from the empty bar to your first working set in a few ascending sets. Enter the weight of your first working set and pick the lift to get the ramp, rounded to what the plates can load.',
    meta: 'The same default ramps the Barforge app uses. Percentages are of your first working set, not of your max. Adjust to how you feel.',
    example: { lift: 'snatch', unit: 'kg', weight: '100', bar: '20' },
    form: (e) => `<div class="calc-fields"><label class="calc-field is-wide"><span>Lift</span><select name="lift">${Object.entries(WARMUP_LADDERS).map(([k, v]) => `<option value="${k}"${k === e.lift ? ' selected' : ''}>${v.name}</option>`).join('')}</select></label>${numberField('weight', 'First working weight', e.weight)}${unitField(e.unit)}${barField(e.unit, e.bar)}</div>`,
    still: 'N12',
    appLine: 'Barforge builds the warm-up ramp into each session from the weight of your first working set, with fewer, lighter sets, and moves it if you lift more than planned.',
    how: `<p>The snatch and the clean and jerk are not taken cold. The ramp starts with the empty bar, spends a little longer at light weights rehearsing the movement, then takes smaller jumps as it nears the work.</p>
<ul>
<li><strong>Snatch:</strong> the bar for 5, then 50% for 2 sets of 3, 70% for 2, 85% for 1, 92% for 1.</li>
<li><strong>Clean and jerk:</strong> the bar for 5, then 50% for 2 sets of 3, 70% for 2, 85% for 1.</li>
<li><strong>Squat or pull:</strong> the bar for 5, then 60% for 3, 80% for 1.</li>
</ul>
<p>The snatch ramp ends tighter than the clean and jerk because it is the more technical lift. Each weight is rounded down to what the plates can load, so a rung never goes past its percentage. Rest about 60 seconds between ramp sets.</p>
<p><strong>Worked example.</strong> A 100 kg snatch as the first working set: the 20 kg bar for 5, then 50 kg for 2 sets of 3, 70 kg for 2, 85 kg for 1 and 92 kg for 1.</p>`,
    table: () => {
      const rows = [60, 80, 100, 120, 140].map((w) => { const r = warmUpRamp(w, 20, 'kg', 'snatch').rows.filter((x) => x.percent); return `<tr><th scope="row">${w} kg</th>${[50, 70, 85, 92].map((pc) => `<td>${r.find((x) => x.percent === pc).weight} kg</td>`).join('')}</tr>`; }).join('');
      return { heading: 'Snatch ramp for common working weights', intro: 'The loaded weights for each rung, on a 20 kg bar.',
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">First working set</th><th scope="col">50%</th><th scope="col">70%</th><th scope="col">85%</th><th scope="col">92%</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['How many warm-up sets should I do?', 'Enough to feel ready without tiring yourself. This ramp is about six sets for the snatch and five for the clean and jerk. Fewer, lighter sets suit a light day; add a rung if the first working set feels heavy.'],
      ['Do I warm up off my max or my working weight?', 'Your first working weight. A ramp is preparation for the work in front of you, so on a light day it should be light.'],
      ['How long should I rest between warm-up sets?', 'About a minute. A warm-up is rehearsal, not work, so the rests are short.'],
      ['Can I change the jumps?', 'Yes. These are defaults. Move a rung if the jump to the next one feels too big, and keep the last rung close to the work.'],
    ],
    note: TRAINING_NOTE,
  },
  {
    slug: 'training-volume-calculator',
    calc: 'volume',
    name: 'Training volume calculator',
    group: 'Training',
    line: 'Sets times reps times weight',
    title: 'Training Volume Calculator: Tonnage',
    description: 'Free training volume calculator: enter sets, reps and weight for your volume load (tonnage) and total reps, with intensity if you add your max.',
    lead: 'Volume load, often called tonnage, adds up the work in a set scheme: sets times reps times weight. Enter your sets, reps and weight to get it, and add your max to see the intensity.',
    meta: 'Volume load is a simple measure. It says how much you lifted, not how hard it was. Compare like with like.',
    example: { unit: 'kg', sets: '5', reps: '3', weight: '80', max: '100' },
    form: (e) => `<div class="calc-fields">${numberField('sets', 'Sets', e.sets, { step: '1' })}${numberField('reps', 'Reps per set', e.reps, { step: '1' })}${numberField('weight', 'Weight', e.weight)}${numberField('max', 'Your max (optional)', e.max, { placeholder: 'Optional' })}${unitField(e.unit)}</div>`,
    still: 'G7',
    appLine: 'Barforge adds up the sets, reps and tonnage of every session for you, and keeps them in your Log Book, newest first.',
    how: `<p>Volume load is the weight moved over a set scheme: sets × reps × weight. Add the lines together for a whole session, or add the sessions for a week.</p>
<ol>
<li>Reps = sets × reps per set.</li>
<li>Volume load = reps × weight.</li>
<li>Intensity = weight ÷ your max × 100.</li>
</ol>
<p>Use it to compare weeks of the same lift. It is less useful between different lifts, because the same tonnage of snatches and of squats is not the same work.</p>
<p><strong>Worked example.</strong> 5 sets of 3 at 80 kg: 5 × 3 = 15 reps, and 15 × 80 = 1,200 kg of volume load. At a 100 kg max, that is 80% intensity.</p>`,
    table: () => {
      const rows = [[3, 5], [4, 4], [5, 3], [6, 2], [8, 1]].map(([sets, reps]) => `<tr><th scope="row">${sets} × ${reps}</th><td>${sets * reps}</td><td>${(sets * reps * 80).toLocaleString('en-US')} kg</td></tr>`).join('');
      return { heading: 'How volume adds up at 80 kg', intro: 'Common set schemes at 80 kg, with their total reps and volume load.',
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">Sets × reps</th><th scope="col">Total reps</th><th scope="col">Volume load</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['What is volume load or tonnage?', 'The total weight lifted: sets × reps × weight. It is a quick measure of how much work a session or a week holds.'],
      ['Is more volume better?', 'Not on its own. Volume has to match your recovery and your goal. For the classic lifts, intensity and technique matter as much as the total.'],
      ['Should I compare volume across different lifts?', 'Compare the same lift over time. Tonnage on different lifts is not the same work.'],
      ['How is this different from Prilepin\'s chart?', 'Prilepin\'s chart suggests how many reps to do at each intensity. Volume load tells you what the reps you did added up to.'],
    ],
    note: TRAINING_NOTE,
  },
  {
    slug: 'total-goal-calculator',
    calc: 'totalSplit',
    name: 'Weightlifting total goal calculator',
    group: 'Competition',
    line: 'Split a target total into a snatch and a clean and jerk',
    title: 'Weightlifting Total Goal Calculator: Snatch and C&J',
    description: 'Free weightlifting total goal calculator: enter a target total to see the snatch and clean and jerk that make it, at the usual ratio between the two lifts.',
    lead: 'A total goal is two goals: a snatch and a clean and jerk. Enter the total you are aiming for and this splits it into the two lifts, at the usual ratio between them.',
    meta: 'Uses the middle of the usual snatch to clean and jerk range the Barforge app watches, 1.20 to 1.28. A rough guide, not a rule.',
    example: { unit: 'kg', total: '300' },
    form: (e) => `<div class="calc-fields">${numberField('total', 'Target total', e.total)}${unitField(e.unit)}</div>`,
    still: 'G1',
    appLine: 'Barforge keeps your total on top of your PR tracker, so you can watch both lifts move toward the number you set.',
    how: `<p>The clean and jerk is usually 1.20 to 1.28 times the snatch. This calculator takes the middle of that range, 1.24, and divides the total to match.</p>
<ol>
<li>Snatch = total ÷ (1 + 1.24).</li>
<li>Clean and jerk = total - snatch.</li>
</ol>
<p>Your own split may differ. A lifter with a strong snatch, or a weaker clean and jerk, sits at the low end of the range; the reverse sits at the high end.</p>
<p><strong>Worked example.</strong> A 300 kg total: 300 ÷ 2.24 = 133.9, so a 134 kg snatch and a 166 kg clean and jerk. A snatch anywhere from 132 to 136 kg keeps the split in the usual range.</p>`,
    table: () => {
      const rows = [200, 250, 300, 350, 400].map((t) => { const r = splitTotal(t); return `<tr><th scope="row">${t} kg</th><td>${r.snatch} kg</td><td>${r.cj} kg</td><td>${r.snatchLow} to ${r.snatchHigh} kg</td></tr>`; }).join('');
      return { heading: 'Total goals split into two lifts', intro: 'A snatch and clean and jerk for common total goals, with the usual snatch range.',
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">Total</th><th scope="col">Snatch</th><th scope="col">Clean and jerk</th><th scope="col">Usual snatch range</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['How do I split a weightlifting total into snatch and clean and jerk?', 'Divide the total by 2.24 for the snatch, and subtract it from the total for the clean and jerk. That puts the clean and jerk at 1.24 times the snatch, the middle of the usual range.'],
      ['Should my snatch be 80% of my clean and jerk?', 'About 78% to 83% is the usual range, which matches a clean and jerk of 1.20 to 1.28 times the snatch. It is a guide from community benchmarks, not a standard.'],
      ['What if my split is different?', 'Plenty of lifters are. A weaker snatch or clean and jerk shows where to put the next months of training. The snatch to clean and jerk ratio calculator checks your own numbers.'],
      ['Is this a plan to reach the total?', 'No. It only splits a number. Reaching it takes training, recovery and time.'],
    ],
    note: TRAINING_NOTE,
  },
  {
    slug: 'percent-of-max-calculator',
    calc: 'percentOf',
    name: 'Percent of max calculator',
    group: 'Training',
    line: 'What percent of your max is a weight',
    title: 'Percent of Max Calculator: What % of My Max Is This?',
    description: 'Free percent of max calculator: enter a weight and your max to see what percentage of your max it is. kg or lb, for any lift.',
    lead: 'Programs are written in percentages, but you often know the weight, not the percentage. Enter a weight and your max to see what percent of your max it is.',
    meta: 'The reverse of the percentage chart: weight in, percentage out. Works for any lift and any unit.',
    example: { unit: 'kg', weight: '85', max: '100' },
    form: (e) => `<div class="calc-fields">${numberField('weight', 'Weight on the bar', e.weight)}${numberField('max', 'Your max (1RM)', e.max)}${unitField(e.unit)}</div>`,
    still: 'B1',
    appLine: 'Barforge shows the weight for every set from your own maxes, so you rarely need to work a percentage out by hand.',
    how: `<p>A percentage of your max is the weight divided by the max, times 100. If you lift 85 kg and your max is 100 kg, the weight is 85% of your max.</p>
<ol>
<li>Divide the weight by your max.</li>
<li>Multiply by 100.</li>
</ol>
<p>Use a max you have lifted recently. An old or ground-out max makes every percentage read lighter than it feels.</p>
<p><strong>Worked example.</strong> 85 kg with a 100 kg max: 85 ÷ 100 = 0.85, so 85%.</p>`,
    table: () => {
      const rows = [50, 60, 70, 75, 80, 85, 90, 95, 100].map((p) => `<tr><th scope="row">${p}%</th><td>${p} kg</td></tr>`).join('');
      return { heading: 'Percentages of a 100 kg max', intro: 'The weight at each percentage of a 100 kg max. For another max, scale the weight in proportion.',
        html: `<table class="calc-table"><thead><tr><th scope="col">Percent</th><th scope="col">Weight</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['How do I work out what percent of my max a weight is?', 'Divide the weight by your max and multiply by 100. 80 kg of a 100 kg max is 80%.'],
      ['What if the percentage is over 100?', 'It means the weight is above your max, so it would be a new personal best.'],
      ['Which max should I use?', 'A max you have lifted recently and well. If you only have a set of several reps, estimate your max with the 1RM calculator first.'],
      ['How do I go the other way, from percentage to weight?', 'Use the percentage chart calculator: enter your max and it lists the weights from 50% to 105%.'],
    ],
    note: TRAINING_NOTE,
  },
  {
    slug: 'reps-at-percentage-calculator',
    calc: 'repsAt',
    name: 'Reps at a percentage calculator',
    group: 'Training',
    line: 'How many reps you can do at a percent of your max',
    title: 'Reps at a Percentage Calculator: How Many Reps at 80%?',
    description: 'Free reps at a percentage calculator: enter a percent of your max to see about how many reps you can do, with a table from 60% to 100% (Epley formula).',
    lead: 'The heavier the weight, the fewer reps you can do. Enter a percentage of your max and this shows about how many reps you can usually do at it, taken close to failure.',
    meta: 'Uses the Epley formula, the default in the Barforge app, turned around. An estimate: most accurate between 75% and 100%.',
    example: { percent: '80' },
    form: (e) => `<div class="calc-fields">${numberField('percent', 'Percent of your max', e.percent, { step: '1' })}</div>`,
    still: 'G6',
    appLine: 'Barforge logs your rep records, a double or a triple, separately from your max, so you can see what you really did at each weight.',
    how: `<p>The Epley formula estimates a one-rep max from a set: max = weight × (1 + reps ÷ 30). Turn it around to find reps for a given percentage.</p>
<ol>
<li>Reps = 30 × (100 ÷ percent - 1).</li>
<li>Round down to a whole rep. At or above about 97%, that is a single.</li>
</ol>
<p>The estimate assumes a set taken close to failure. It is closest between 75% and 100%; below that, a long set depends more on conditioning than strength, so treat it as rough.</p>
<p><strong>Worked example.</strong> At 80%: 30 × (100 ÷ 80 - 1) = 30 × 0.25 = 7.5, so about 7 reps.</p>`,
    table: () => {
      const rows = [60, 65, 70, 75, 80, 85, 90, 95, 100].map((p) => `<tr><th scope="row">${p}%</th><td>${repsAtPercent(p)}</td></tr>`).join('');
      return { heading: 'Reps by percentage of max', intro: 'About how many reps you can usually do, by the Epley formula. Read it the other way to pick a weight for a set.',
        html: `<table class="calc-table"><thead><tr><th scope="col">Percent of 1RM</th><th scope="col">Reps</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['How many reps can I do at 80% of my max?', 'About 7, close to failure, by the Epley formula. In training you would stop well short of that, usually at 2 to 4 reps for the classic lifts.'],
      ['How many reps can I do at 90%?', 'About 3 close to failure. At 95% and above it is about a single.'],
      ['Is this accurate for the snatch and clean and jerk?', 'Less so. Technique limits a heavy set of the classic lifts before strength does, so you will usually get fewer reps than the formula says.'],
      ['Should I train to failure?', 'Rarely. The table shows the most you could do, not what to do. Programs stop sets well before failure.'],
    ],
    note: TRAINING_NOTE,
  },
  {
    slug: 'sinclair-equivalent-total',
    calc: 'sinclairEquivalent',
    name: 'Sinclair equivalent total calculator',
    group: 'Competition',
    line: 'The total that scores the same at another bodyweight',
    title: 'Sinclair Equivalent Total: What Total at Another Weight?',
    description: 'Free Sinclair equivalent calculator: see the total that scores the same Sinclair at another bodyweight. Men and women, kg or lb.',
    lead: 'Thinking of moving up or down a weight class? This shows the total you would need at another bodyweight to score the same Sinclair total you score now.',
    meta: `Uses the ${SINCLAIR.cycle} coefficients, the same as the Sinclair calculator and the Barforge app.`,
    example: { sex: 'men', unit: 'kg', bodyweight: '81', total: '300', newBodyweight: '88' },
    form: (e) => segmented('sex', 'Category', [['men', 'Men'], ['women', 'Women']], e.sex)
      + `<div class="calc-fields">${numberField('bodyweight', 'Bodyweight now', e.bodyweight, { step: '0.1' })}${numberField('total', 'Your total', e.total)}${numberField('newBodyweight', 'Bodyweight to compare', e.newBodyweight, { step: '0.1' })}${unitField(e.unit)}</div>`,
    still: 'I8',
    appLine: 'Barforge shows your Sinclair total from your own best lifts and bodyweight, so you can see how a change of weight moves your score.',
    how: `<p>Your Sinclair total is your total times a bodyweight coefficient. Two totals score the same when total × coefficient is equal, so the equivalent total is your current Sinclair total divided by the coefficient at the new bodyweight.</p>
<ol>
<li>Sinclair total now = your total × the coefficient at your bodyweight.</li>
<li>Equivalent total = that Sinclair total ÷ the coefficient at the new bodyweight.</li>
</ol>
<p>It tells you what a move would cost or save in total. It does not say whether you can reach that total at the new weight, or how a weight change will feel.</p>
<p><strong>Worked example.</strong> An 81 kg man with a 300 kg total has a Sinclair total of 380.7. At 88 kg the coefficient is lower, so the same score needs a 313.2 kg total, 13.2 kg more.</p>`,
    table: () => {
      const rows = [61, 67, 73, 81, 89, 96, 102, 109].map((w) => `<tr><th scope="row">${w} kg</th><td>${(equivalentTotal('men', 81, 300, w)).toFixed(1)} kg</td></tr>`).join('');
      return { heading: 'A 300 kg total at 81 kg, at other bodyweights', intro: 'The total at each bodyweight that scores the same Sinclair as 300 kg at 81 kg, for men.',
        html: `<table class="calc-table"><thead><tr><th scope="col">Bodyweight</th><th scope="col">Equal total</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['How do I compare totals at different bodyweights?', 'Multiply each total by the Sinclair coefficient for its bodyweight. The higher result is the stronger performance for the lifter\'s size.'],
      ['Is it better to move up a weight class?', 'This only shows the total a move would ask for. Whether it is better depends on your frame, your strength at the new weight and what the meet offers.'],
      ['Why does the total I need go up as bodyweight goes up?', 'The Sinclair coefficient is smaller for a heavier lifter, so the same score takes a bigger total.'],
      ['Which coefficients does it use?', `The ${SINCLAIR.cycle} coefficients, the same as the Sinclair calculator and the Barforge app.`],
    ],
  },
  {
    slug: 'bodyweight-multiple-calculator',
    calc: 'bodyweightMultiples',
    name: 'Bodyweight multiple calculator',
    group: 'Lift balance and loading',
    line: 'Your lifts as multiples of bodyweight',
    title: 'Bodyweight Multiple Calculator for Lifters',
    description: 'Free bodyweight multiple calculator: enter your bodyweight and your snatch, clean and jerk and squats to see each as a multiple of bodyweight. kg or lb.',
    lead: 'Relative strength is a lift divided by bodyweight. Enter your bodyweight and any of your lifts to see each as a multiple of bodyweight.',
    meta: 'Plain division, with no standards attached. Leave a lift empty to skip it.',
    example: { unit: 'kg', bodyweight: '81', snatch: '100', cj: '125', frontSquat: '', backSquat: '160' },
    form: (e) => `<div class="calc-fields is-grid">${numberField('bodyweight', 'Bodyweight', e.bodyweight, { step: '0.1' })}${unitField(e.unit)}</div><div class="calc-fields is-grid">${['snatch', 'cj', 'frontSquat', 'backSquat'].map((k) => numberField(k, LIFT_NAMES[k], e[k], { placeholder: 'Optional' })).join('')}</div>`,
    still: 'D9',
    appLine: 'Barforge keeps your lifts and bodyweight together and shows how your lifts relate to each other in your cycle report.',
    how: `<p>A bodyweight multiple is the weight you lifted divided by your bodyweight. A 100 kg snatch at 81 kg bodyweight is 1.23 times bodyweight.</p>
<ol>
<li>Divide each lift by your bodyweight.</li>
<li>Read the result as a multiple: 1.5 means one and a half times bodyweight.</li>
</ol>
<p>It is the simplest way to compare strength across body sizes, but it favors lighter lifters at the top end. For competition scoring, the Sinclair total adjusts for that.</p>
<p><strong>Worked example.</strong> At 81 kg: a 100 kg snatch is 1.23 times, a 125 kg clean and jerk is 1.54 times and a 160 kg back squat is 1.98 times bodyweight.</p>`,
    table: () => {
      const rows = [60, 70, 80, 90, 100].map((bw) => `<tr><th scope="row">${bw} kg</th>${[1, 1.5, 2].map((m) => `<td>${Math.round(bw * m)} kg</td>`).join('')}</tr>`).join('');
      return { heading: 'What a multiple means in weight', intro: 'The weight that is 1, 1.5 and 2 times bodyweight, at common bodyweights.',
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">Bodyweight</th><th scope="col">1 ×</th><th scope="col">1.5 ×</th><th scope="col">2 ×</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['How do I work out a bodyweight multiple?', 'Divide the weight you lifted by your bodyweight. 160 kg at 80 kg bodyweight is 2.0 times bodyweight.'],
      ['Is a higher multiple always stronger?', 'For the same bodyweight, yes. Across bodyweights, lighter lifters tend to have higher multiples, so scores like Sinclair are used for competition.'],
      ['What is a good multiple?', 'It depends on the lift, your training age and your goals, so this page does not claim a standard. Track your own multiple over time.'],
      ['Which unit should I use?', 'Either, as long as your bodyweight and your lifts use the same one.'],
    ],
  },
  {
    slug: 'rep-max-calculator',
    calc: 'repMax',
    name: 'Rep max calculator',
    group: 'Training',
    line: 'The weight you can lift for 1 to 10 reps',
    title: 'Rep Max Calculator: Weight for 1 to 10 Reps',
    description: 'Free rep max calculator: enter your one-rep max to see the weight you can usually lift for 1 to 10 reps. kg or lb, using the Epley formula.',
    lead: 'A rep max is the most weight you can lift for a set number of reps. Enter your one-rep max to see the weight for 1 to 10 reps.',
    meta: 'Uses the Epley formula turned around, the same one as the 1RM calculator. An estimate, closest at 2 to 6 reps.',
    example: { unit: 'kg', max: '150' },
    form: (e) => `<div class="calc-fields">${numberField('max', 'One-rep max', e.max)}${unitField(e.unit)}</div>`,
    still: 'G6',
    appLine: 'Barforge logs your rep records and works your estimated max from every set, so your rep maxes stay current.',
    how: `<p>The one-rep max formula says a max equals the weight times (1 + reps ÷ 30). Turned around, the weight for a number of reps is your max divided by (1 + reps ÷ 30).</p>
<ol>
<li>Pick the number of reps.</li>
<li>Divide your max by 1 plus reps over 30.</li>
<li>One rep is your max itself.</li>
</ol>
<p>Formulas like this are rough. They are closest for 2 to 6 reps, and drift for long sets.</p>
<p><strong>Worked example.</strong> From a 150 kg max, 5 reps is 150 ÷ (1 + 5 ÷ 30) = 128.6 kg, so about 128.5 kg on the bar. Ten reps is 112.5 kg.</p>`,
    table: () => {
      const rows = [100, 150, 200].map((m) => `<tr><th scope="row">${m} kg</th>${[1, 3, 5, 8].map((r) => `<td>${formatNumber(roundTo(weightForReps(m, r), 0.5))} kg</td>`).join('')}</tr>`).join('');
      return { heading: 'Rep maxes from common maxes', intro: 'The weight for 1, 3, 5 and 8 reps from three maxes, rounded to 0.5 kg.',
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">One-rep max</th><th scope="col">1 rep</th><th scope="col">3 reps</th><th scope="col">5 reps</th><th scope="col">8 reps</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['How do I work out my 5-rep max?', 'Divide your one-rep max by 1.167 (that is 1 + 5 ÷ 30). A 150 kg max gives about 128.5 kg for five reps.'],
      ['Is this accurate?', 'It is an estimate. Formulas are closest for 2 to 6 reps and less reliable for long sets, and your own numbers will differ.'],
      ['How is this different from the 1RM calculator?', 'The 1RM calculator goes from a set to a max. This goes the other way, from a max to the weight for a number of reps.'],
      ['Should I train at my rep max?', 'Not usually. A rep max is the most you could do, and most programs stop sets before that point.'],
    ],
    note: TRAINING_NOTE,
  },
  {
    slug: 'training-max-calculator',
    calc: 'trainingMax',
    name: 'Training max calculator',
    group: 'Training',
    line: 'A training max as a percentage of your max',
    title: 'Training Max Calculator: Percent of Your 1RM',
    description: 'Free training max calculator: enter your max and a percentage to get a training max for your program. Common choices are 85 to 95 percent. kg or lb.',
    lead: 'A training max is a number a little under your true max, used as the base for a program. Enter your max and the percentage your program asks for.',
    meta: 'Your program sets the percentage. Many use 85 to 95, but there is no standard.',
    example: { unit: 'kg', max: '150', percent: '90' },
    form: (e) => `<div class="calc-fields">${numberField('max', 'Your max', e.max)}${numberField('percent', 'Percent', e.percent)}${unitField(e.unit)}</div>`,
    still: 'B1',
    appLine: 'Barforge works your session weights from your numbers and shows each set on one card, so you do not redo the math at the bar.',
    how: `<p>A training max is your max times a percentage. Programs that use one build every percentage on it, so a bad day or a stale max does not skew the whole block.</p>
<ol>
<li>Pick the percentage your program calls for.</li>
<li>Multiply your max by it and round to a weight you can load.</li>
</ol>
<p>The percentage is the program's choice. This calculator does not say which is right for you.</p>
<p><strong>Worked example.</strong> 90% of a 150 kg max is 135 kg. The program's 80% day is then 80% of 135, which is 108 kg.</p>`,
    table: () => {
      const rows = [100, 125, 150, 175, 200].map((m) => `<tr><th scope="row">${m} kg</th>${[85, 90, 95].map((p) => `<td>${formatNumber(roundTo(trainingMax(m, p), 0.5))} kg</td>`).join('')}</tr>`).join('');
      return { heading: 'Training maxes at common percentages', intro: 'A training max at 85, 90 and 95 percent, rounded to 0.5 kg.',
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">Your max</th><th scope="col">85%</th><th scope="col">90%</th><th scope="col">95%</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['What is a training max?', 'A number a bit under your true max, used as the base for the percentages in a program.'],
      ['What percentage should I use?', 'Your program says. Many use 85 to 95 percent of a max. A lower number leaves more room.'],
      ['Is a training max the same as a one-rep max?', 'No. It is deliberately lower, so the weights stay manageable.'],
      ['When should I update it?', 'When your program says to, or after a new max. Updating often can undo the point of using one.'],
    ],
    note: TRAINING_NOTE,
  },
  {
    slug: 'average-intensity-calculator',
    calc: 'averageIntensity',
    name: 'Average intensity calculator',
    group: 'Training',
    line: 'Average weight and intensity across your sets',
    title: 'Average Intensity Calculator for Lifting Sessions',
    description: 'Free average intensity calculator: enter the weights and reps you lifted to get the average weight per rep, volume load and average intensity.',
    lead: 'Average intensity is the average weight per rep, as a percentage of your max. Enter the weights you lifted and the reps at each, and your max.',
    meta: 'Weights each rep equally, so a heavy single counts the same as a rep in a lighter set.',
    example: { unit: 'kg', max: '150', w1: '100', r1: '6', w2: '110', r2: '4', w3: '120', r3: '2', w4: '', r4: '', w5: '', r5: '' },
    form: (e) => `<div class="calc-fields is-grid">${numberField('max', 'Your max (optional)', e.max, { placeholder: 'Optional' })}${unitField(e.unit)}</div>`
      + [1, 2, 3, 4, 5].map((i) => `<div class="calc-fields is-grid">${numberField(`w${i}`, `Weight ${i}`, e[`w${i}`], { placeholder: i < 3 ? '' : 'Optional' })}${numberField(`r${i}`, `Reps at weight ${i}`, e[`r${i}`], { placeholder: i < 3 ? '' : 'Optional', step: '1' })}</div>`).join(''),
    still: 'G7',
    appLine: 'Barforge logs every set in your Log Book, so volume and intensity are one tap away, without a spreadsheet.',
    how: `<p>Average intensity is the volume load divided by the total reps, which gives the average weight per rep. Divide that by your max for a percentage.</p>
<ol>
<li>Multiply each weight by its reps and add them for the volume load.</li>
<li>Divide by the total reps for the average weight.</li>
<li>Divide by your max, times 100, for the average intensity.</li>
</ol>
<p>It describes a session. It does not say whether the session was a good one.</p>
<p><strong>Worked example.</strong> 6 reps at 100 kg, 4 at 110 and 2 at 120 is 12 reps and 1,280 kg of volume. The average is 106.7 kg, which is 71% of a 150 kg max.</p>`,
    table: () => {
      const rows = [60, 70, 80, 90].map((p) => `<tr><th scope="row">${p}%</th><td>${formatNumber(roundTo(150 * p / 100, 0.5))} kg</td></tr>`).join('');
      return { heading: 'What an average intensity means in weight', intro: 'The average weight per rep at four intensities, for a 150 kg max.',
        html: `<table class="calc-table"><thead><tr><th scope="col">Average intensity</th><th scope="col">Weight per rep</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['How do I calculate average intensity?', 'Add up weight times reps for every set, divide by the total reps, then divide by your max and multiply by 100.'],
      ['What is volume load?', 'Sets times reps times weight, added across the session. The training volume calculator does it for one set scheme.'],
      ['What is a good average intensity?', 'It depends on the phase and the program, so this page does not claim a target. Track your own.'],
      ['Do warm-ups count?', 'That is your choice. Leave them out to see your working sets, or add them to see the whole session.'],
    ],
    note: TRAINING_NOTE,
  },
  {
    slug: 'sinclair-by-weight-class',
    calc: 'sinclairClasses',
    name: 'Sinclair by weight class calculator',
    group: 'Competition',
    line: 'Your total scored at each category limit',
    title: 'Sinclair by Weight Class: Score at Each Limit',
    description: 'Free calculator: see the Sinclair total the same weightlifting total scores at each senior weight category limit. Men and women, kg or lb.',
    lead: 'The same total scores differently at different bodyweights. Enter a total to see its Sinclair total at every senior category limit.',
    meta: `Uses the ${SINCLAIR.cycle} coefficients and the senior categories from 1 June 2025, as in the Barforge app.`,
    example: { sex: 'men', unit: 'kg', total: '300' },
    form: (e) => segmented('sex', 'Category', [['men', 'Men'], ['women', 'Women']], e.sex)
      + `<div class="calc-fields">${numberField('total', 'Your total', e.total)}${unitField(e.unit)}</div>`,
    still: 'I8',
    appLine: 'Barforge scores your total for your own bodyweight and keeps it on your PR tracker, so you see how your score moves.',
    how: `<p>A Sinclair total is a total times the coefficient for a bodyweight. The coefficient is smaller as bodyweight rises, so the same total scores less at a heavier limit.</p>
<ol>
<li>Take the bodyweight limit of each senior category.</li>
<li>Look up the Sinclair coefficient for that bodyweight.</li>
<li>Multiply your total by it.</li>
</ol>
<p>It is a comparison of scores. It does not say whether you could lift the total at that weight, or make it.</p>
<p><strong>Worked example.</strong> A 300 kg total scores 461.5 at 60 kg and 331.7 at 110 kg. At 88 kg it scores 364.7.</p>`,
    table: () => {
      const rows = WEIGHT_CLASS_LIMITS.men.map((l) => `<tr><th scope="row">${l} kg</th><td>${(sinclairCoefficient('men', l) * 300).toFixed(1)}</td></tr>`).join('');
      return { heading: 'A 300 kg total at each men\'s limit', intro: 'The Sinclair total a 300 kg total scores at each senior men\'s category limit.',
        html: `<table class="calc-table"><thead><tr><th scope="col">Bodyweight</th><th scope="col">Sinclair total</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['Which weight class scores best for my total?', 'The lightest one scores most for the same total, but you would have to lift it there. This only shows the score, not what is possible.'],
      ['Why does the score drop at heavier limits?', 'The coefficient is smaller for a heavier lifter, so the same total is worth less.'],
      ['Which coefficients does it use?', `The ${SINCLAIR.cycle} coefficients, the same as the Sinclair calculator and the Barforge app.`],
      ['Does it include the plus category?', 'No. The plus category has no limit, so there is no single bodyweight to score at. Use the Sinclair calculator with your own bodyweight.'],
    ],
  },
  {
    slug: 'back-off-sets-calculator',
    calc: 'backOff',
    name: 'Back-off sets calculator',
    group: 'Training',
    line: 'The weights for each set after a top set',
    title: 'Back-Off Sets Calculator: Weights After a Top Set',
    description: 'Free back-off sets calculator: enter your top set and a percent drop per set to get the weight of each back-off set. Rounded to loadable weights.',
    lead: 'Back-off sets follow a heavy top set with lighter work. Enter your top set, the drop per set and how many sets, and get the weight for each.',
    meta: 'Each set is a fixed percentage lighter than your top set. The drop is the program\'s call.',
    example: { unit: 'kg', top: '120', drop: '5', count: '4' },
    form: (e) => `<div class="calc-fields">${numberField('top', 'Top set weight', e.top)}${numberField('drop', 'Drop per set, %', e.drop, { step: '0.5' })}${numberField('count', 'Back-off sets', e.count, { step: '1' })}${unitField(e.unit)}</div>`,
    still: 'B1',
    appLine: 'Barforge shows one set at a time, so you load the next weight without a chart on your phone.',
    how: `<p>Each back-off set is a percentage of the top set. With a 5% drop, set one is 95%, set two is 90%, and so on.</p>
<ol>
<li>Subtract the drop from 100% once for each set.</li>
<li>Multiply the top set by that percentage.</li>
<li>Round to a weight you can load.</li>
</ol>
<p>How big the drop is and how many sets to do is up to your program. This does not recommend one.</p>
<p><strong>Worked example.</strong> After a 120 kg top set with a 5% drop: 114, 108, 102 and 96 kg.</p>`,
    table: () => {
      const rows = [5, 10, 15, 20].map((d) => `<tr><th scope="row">${d}%</th>${backOffSets(100, d, 3, 1).map((x) => `<td>${x.weight} kg</td>`).join('')}</tr>`).join('');
      return { heading: 'Back-off weights from a 100 kg top set', intro: 'The first three back-off sets at four drops.',
        html: `<table class="calc-table is-wide"><thead><tr><th scope="col">Drop</th><th scope="col">Set 1</th><th scope="col">Set 2</th><th scope="col">Set 3</th></tr></thead><tbody>${rows}</tbody></table>` };
    },
    faq: [
      ['What are back-off sets?', 'Lighter sets done after a heavy top set, to add volume at lower weights.'],
      ['How much should I drop?', 'Your program says. Common drops are 5 to 10 percent per set, but there is no standard.'],
      ['Do I drop from the top set or the last set?', 'This calculator drops from the top set each time, so every set is a fixed step lighter than the one before.'],
      ['How is the weight rounded?', 'To the nearest 1 kg, or 5 lb.'],
    ],
    note: TRAINING_NOTE,
  },
];

// One share card per page, made by scripts/calculators/og.mjs. Until it has been
// run for a page, the page falls back to the site card.
const ogImage = (slug, name) => existsSync(resolve(siteDir, `public/assets/og/calc-${slug}.png`))
  ? { image: `og/calc-${slug}.png`, imageAlt: `${name}. A free calculator from Barforge Weightlifting.` } : {};
const getLink = (slug) => `/get/?src=calc-${slug}`;

// ---------- page parts ----------

function head({ title, description, path, jsonLd, depth, image = 'og.png', imageAlt = 'The Barforge Weightlifting wordmark.' }) {
  const css = `${'../'.repeat(depth)}src/calculators/calculators.css`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<!-- Generated by site/scripts/calculators/build.mjs. Edit that file, not this one. -->
<!-- Google Analytics loads only after the visitor accepts, from /consent.js. -->
<script src="/consent.js" defer></script>
<title>${esc(title)}</title>
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${ORIGIN}${path}" />
<meta name="theme-color" content="#1A1A1A" />
<meta name="apple-itunes-app" content="app-id=6804514003" />
<link rel="icon" type="image/svg+xml" href="/assets/mark.svg" />
<link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png" />
<link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png" />
<link rel="icon" href="/favicon.ico" sizes="48x48" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Barforge Weightlifting" />
<meta property="og:url" content="${ORIGIN}${path}" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:locale" content="en_US" />
<meta property="og:image" content="${ORIGIN}/assets/${image}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${esc(imageAlt)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(description)}" />
<meta name="twitter:image" content="${ORIGIN}/assets/${image}" />
<link rel="stylesheet" href="${css}" />
${jsonLd.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>`;
}

function header(slug) {
  return `<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
<nav class="wrap nav" aria-label="Main">
<a class="nav-logo" href="/"><img src="/assets/logo.svg" alt="Barforge Weightlifting home" width="160" height="36" /></a>
<div class="nav-links">
<a href="/">App</a>
<a href="/calculators/"${slug ? '' : ' aria-current="page"'}>Calculators</a>
<a href="/#pricing">Pricing</a>
<a href="/help/">Help</a>
</div>
<a class="btn btn-small" href="${getLink(slug || 'hub')}" data-cta="nav">Get the free app</a>
</nav>
</header>`;
}

function appCard(c) {
  const s = still(c.still);
  return `<aside class="app-card" aria-labelledby="app-card-title">
<img class="app-icon" src="/assets/mark.svg" alt="" width="56" height="56" />
<h2 id="app-card-title">This calculator is built into Barforge</h2>
<p>${esc(c.appLine)}</p>
<img class="app-still" src="/${s.src}" srcset="/${s.src} 600w, /${s.large} 900w" sizes="240px" alt="${esc(s.alt)}" width="240" height="427" loading="lazy" />
<a class="btn btn-block" href="${getLink(c.slug)}" data-cta="side">Get Barforge, free</a>
<p class="app-fine">iPhone and Android. Free tier, no account needed.</p>
</aside>`;
}

function band(slug) {
  const s = still('I4');
  return `<section class="band" aria-labelledby="band-title">
<img class="band-still" src="/${s.src}" alt="${esc(s.alt)}" width="150" height="267" loading="lazy" />
<div class="band-body">
<h2 id="band-title">Stop doing the math between sets</h2>
<ul>
<li>Every calculator on this site, inside the app, offline</li>
<li>Programs that set your weights from your own maxes</li>
<li>Bar path and a technique grade from a phone video, no sensor</li>
<li>A free tier with no account, on iPhone and Android</li>
</ul>
<div class="badges">
<a href="${SITE.links.appStore}" data-cta="badge-ios"><img src="/assets/app-store-badge-black.svg" alt="Download on the App Store" width="144" height="48" /></a>
<a href="${SITE.links.playStore}" data-cta="badge-android"><img src="/assets/google-play-badge.png" alt="Get it on Google Play" width="186" height="72" /></a>
</div>
</div>
</section>`;
}

function footer() {
  return `<footer class="site-footer">
<div class="wrap">
<nav aria-label="Footer"><a href="/">Home</a><a href="/bar-path-app/">Bar path app</a><a href="/calculators/">Calculators</a><a href="/help/">Help</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a><button type="button" data-cookie-settings>Cookie settings</button></nav>
<p>Barforge Weightlifting is not affiliated with, endorsed by, or connected to the IWF, USA Weightlifting, or any equipment manufacturer. App Store is a service mark of Apple Inc., registered in the U.S. and other countries. Google Play and the Google Play logo are trademarks of Google LLC.</p>
</div>
</footer>`;
}

const organization = { '@type': 'Organization', name: 'Better Built Apps LLC', url: ORIGIN };
const breadcrumbs = (items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${ORIGIN}${path}` })),
});

function calculatorPage(c) {
  const path = `/calculators/${c.slug}/`;
  const table = c.table();
  const others = CALCULATORS.filter((o) => o.slug !== c.slug);
  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'WebApplication', name: c.name, url: `${ORIGIN}${path}`,
      description: c.description, applicationCategory: 'SportsApplication', operatingSystem: 'Any (web browser)',
      isAccessibleForFree: true, offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      datePublished: '2026-12-01', dateModified: UPDATED, publisher: organization, inLanguage: 'en',
      isPartOf: { '@type': 'WebSite', name: 'Barforge Weightlifting', url: ORIGIN },
      mainEntityOfPage: `${ORIGIN}${path}`,
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    breadcrumbs([['Home', '/'], ['Calculators', '/calculators/'], [c.name, path]]),
  ];
  return `${head({ title: `${c.title} | Barforge`.length <= 62 ? `${c.title} | Barforge` : c.title, description: c.description, path, jsonLd, depth: 2, ...ogImage(c.slug, c.name) })}
<body data-calculator="${c.slug}">
${header(c.slug)}
<main id="main" class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/calculators/">Calculators</a> <span aria-hidden="true">/</span> <span aria-current="page">${esc(c.name)}</span></nav>
<div class="hero">
<div class="hero-main">
<h1>${esc(c.name)}</h1>
<p class="lead">${esc(c.lead)}</p>
<p class="meta">${esc(c.meta)} Updated ${UPDATED_TEXT}.</p>
<section class="calc-card" aria-label="${esc(c.name)}">
<form data-calc="${c.calc}" novalidate>
${c.form(c.example)}
</form>
<div id="calc-result" class="calc-result" aria-live="polite">${results[c.calc](c.example)}</div>
<div class="calc-share" hidden>
<button type="button" class="calc-share-btn" data-share="native" hidden>Share this calculator</button>
<button type="button" class="calc-share-btn" data-share="copy">Copy link</button>
<span class="calc-share-status" role="status" aria-live="polite"></span>
</div>
<p class="calc-nudge">Want this worked out from your own lifts, every session? <a href="${getLink(c.slug)}" data-cta="inline">Get Barforge free</a></p>
</section>
${c.note ? `<p class="calc-note">${esc(c.note)}</p>` : ''}
</div>
${appCard(c)}
</div>

<section class="prose" aria-labelledby="how">
<h2 id="how">How it works</h2>
${c.how}
</section>

<section class="prose" aria-labelledby="table">
<h2 id="table">${esc(table.heading)}</h2>
<p>${esc(table.intro)}</p>
<div class="calc-table-wrap">${table.html}</div>
</section>

<section class="prose" aria-labelledby="faq">
<h2 id="faq">Questions</h2>
${c.faq.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
</section>

${band(c.slug)}

<section aria-labelledby="more">
<h2 id="more">More free calculators</h2>
<div class="card-grid">
${others.map((o) => `<a class="link-card" href="/calculators/${o.slug}/"><strong>${esc(o.name)}</strong><span>${esc(o.line)}</span></a>`).join('\n')}
<a class="link-card" href="/calculators/"><strong>All calculators</strong><span>Every free tool in one place</span></a>
</div>
</section>
</main>
${footer()}
<script type="module" src="../../src/calculators/main.js"></script>
</body>
</html>
`;
}

function hubPage() {
  const path = '/calculators/';
  const groups = ['Competition', 'Training', 'Lift balance and loading'];
  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Free weightlifting calculators', url: `${ORIGIN}${path}`,
      description: 'Free weightlifting calculators: Sinclair, Robi points, total, weight class, meet attempts, 1RM, barbell plates and weight, percentage chart, Prilepin, warm-ups, training volume, ratios and kg to lb.',
      dateModified: UPDATED, publisher: organization, inLanguage: 'en',
      mainEntity: { '@type': 'ItemList', itemListElement: CALCULATORS.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: `${ORIGIN}/calculators/${c.slug}/` })) },
    },
    breadcrumbs([['Home', '/'], ['Calculators', path]]),
  ];
  return `${head({ title: 'Free Weightlifting Calculators | Barforge', description: 'Free weightlifting calculators: Sinclair, Robi, total, weight class, 1RM, plates, percentages, attempts, warm-ups and ratios. kg or lb, no sign-up.', path, jsonLd, depth: 1, ...ogImage('hub', 'Free weightlifting calculators') })}
<body data-calculator="hub">
${header(null)}
<main id="main" class="wrap">
<h1 class="hub-title">Free weightlifting calculators</h1>
<p class="lead">Sinclair and Robi scores, your total and weight class, meet attempts, one-rep max, plate loading, percentages, Prilepin zones, warm-ups, training volume and lift ratios for the snatch and the clean and jerk. Free, no sign-up, in kg or lb. The Barforge app does this math for you from your own lifts.</p>
${groups.map((g) => `<section class="hub-group" aria-labelledby="g-${g.split(' ')[0].toLowerCase()}">
<h2 id="g-${g.split(' ')[0].toLowerCase()}">${g}</h2>
<div class="card-grid">
${CALCULATORS.filter((c) => c.group === g).map((c) => `<a class="link-card" href="/calculators/${c.slug}/"><strong>${esc(c.name)}</strong><span>${esc(c.line)}</span></a>`).join('\n')}
</div>
</section>`).join('\n')}
${band('hub')}
</main>
${footer()}
<script type="module" src="../src/calculators/main.js"></script>
</body>
</html>
`;
}

// A landing page for the app's best-known feature, written for the searches people run ("bar path app", "bar path
// tracker"). Same chrome as the calculators; every claim here is one the homepage FAQ and the Bar Trace guide already make.
const BAR_PATH_FAQ = [
  ['Do I need a sensor or any extra hardware?', 'No. Bar Trace reads bar speed, path and phase timing from a phone video. There is no sensor, no clip-on unit and no pairing.'],
  ['Is the bar path tracker free?', 'Yes, three bar-path analyses a month are free, with no account. Pro makes them unlimited and adds side-by-side compare and rep consistency.'],
  ['Does my video get uploaded?', 'No. The analysis runs on your phone, and no clip or lift data is sent anywhere to score it.'],
  ['How should I film the lift?', 'Side-on, with the whole bar in frame and the phone steady. Then trim the clip and tap the plate so the app knows what to follow.'],
  ['How accurate is it?', 'It depends on the clip. When tracking is weak, the app says so and shows the evidence instead of giving you a number it cannot support.'],
  ['Which lifts does it work for?', 'It is built for the snatch and the clean and jerk and their variations, with a grade and one thing to fix on every lift.'],
  ['Is it on iPhone and Android?', 'Yes. Barforge Weightlifting is on the App Store and Google Play.'],
];

function barPathPage() {
  const path = '/bar-path-app/';
  const title = 'Bar Path Tracker App for Weightlifting | Barforge';
  const description = 'Track your bar path from a phone video: path, bar speed and phase timing for the snatch and clean and jerk. No sensor. Analysis runs on your phone. Free to start.';
  const s = still('F9');
  const g = still('F3');
  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'WebPage', name: 'Bar path tracker app for weightlifting', url: `${ORIGIN}${path}`,
      description, dateModified: UPDATED, publisher: organization, inLanguage: 'en',
      about: { '@type': 'SoftwareApplication', name: 'Barforge Weightlifting', applicationCategory: 'SportsApplication', operatingSystem: 'iOS, Android' },
      isPartOf: { '@type': 'WebSite', name: 'Barforge Weightlifting', url: ORIGIN },
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: BAR_PATH_FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    breadcrumbs([['Home', '/'], ['Bar path tracker app', path]]),
  ];
  const link = getLink('bar-path');
  return `${head({ title, description, path, jsonLd, depth: 1 })}
<body data-calculator="landing">
${header('bar-path')}
<main id="main" class="wrap">
<div class="hero">
<div class="hero-main">
<h1>Bar path tracker for weightlifting</h1>
<p class="lead">Film a snatch or a clean and jerk on your phone and Barforge draws where the bar went, how fast it moved and how long each phase took. No sensor, no clip-on unit, no upload. It ends with a grade and the one thing to fix before your next set.</p>
<p class="meta">Free on iPhone and Android. Three analyses a month are free, no account needed.</p>
<div class="badges">
<a href="${SITE.links.appStore}" data-cta="badge-ios"><img src="/assets/app-store-badge-black.svg" alt="Download on the App Store" width="144" height="48" /></a>
<a href="${SITE.links.playStore}" data-cta="badge-android"><img src="/assets/google-play-badge.png" alt="Get it on Google Play" width="186" height="72" /></a>
</div>
</div>
<aside class="app-card" aria-label="Bar Trace in the app">
<img class="app-still" src="/${s.src}" srcset="/${s.src} 600w, /${s.large} 900w" sizes="240px" alt="${esc(s.alt)}" width="240" height="427" />
<a class="btn btn-block" href="${link}" data-cta="side">Get Barforge, free</a>
</aside>
</div>

<section class="prose" aria-labelledby="why">
<h2 id="why">Why track the bar path</h2>
<p>In the snatch and the clean and jerk the bar travels in a curve, not a straight line. Where it swings away from you, where it loops forward and how quickly it moves through each phase are the things a coach reads from video. Barforge reads them for you, so you can see the same things on your own lifts without a coach in the room.</p>
</section>

<section class="prose" aria-labelledby="how">
<h2 id="how">How Bar Trace works</h2>
<ol>
<li><strong>Prop the phone side-on.</strong> Keep the whole bar in frame and the phone steady.</li>
<li><strong>Record, or import a clip.</strong> Use the camera in the app or pick a video you already shot.</li>
<li><strong>Trim the clip and tap the plate.</strong> That tells the app what to follow.</li>
<li><strong>Read the result.</strong> The path is drawn on your lift, with bar speed and phase timing alongside it.</li>
</ol>
<p>The full walk-through is in the help center: <a href="/help/bar-trace/film-a-lift/">how to film a lift and read your bar path</a>.</p>
</section>

<section class="prose" aria-labelledby="get">
<h2 id="get">What you get on every lift</h2>
<ul>
<li>The bar path drawn over your video</li>
<li>Bar speed and phase timing</li>
<li>A technique grade out of 100, with a letter and a ring</li>
<li>One fault named and one cue to fix it, in plain words (<a href="/help/train/technique-doctor/">Technique Doctor</a> connects the faults over weeks)</li>
<li>The lift with the path drawn on, ready to share as a story or a square</li>
<li>With Pro: side-by-side compare and rep consistency</li>
</ul>
<img class="app-still" src="/${g.src}" srcset="/${g.src} 600w, /${g.large} 900w" sizes="240px" alt="${esc(g.alt)}" width="240" height="427" loading="lazy" />
</section>

<section class="prose" aria-labelledby="faq">
<h2 id="faq">Questions</h2>
${BAR_PATH_FAQ.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
</section>

${band('bar-path')}

<section aria-labelledby="more">
<h2 id="more">Free weightlifting calculators</h2>
<div class="card-grid">
${['sinclair', 'one-rep-max', 'percentage-chart', 'meet-attempt-calculator'].map((slug) => { const o = CALCULATORS.find((c) => c.slug === slug); return `<a class="link-card" href="/calculators/${o.slug}/"><strong>${esc(o.name)}</strong><span>${esc(o.line)}</span></a>`; }).join('\n')}
<a class="link-card" href="/calculators/"><strong>All calculators</strong><span>Every free tool in one place</span></a>
</div>
</section>
</main>
${footer()}
</body>
</html>
`;
}

// ---------- write or check ----------

const pages = [['bar-path-app/index.html', barPathPage()], ['calculators/index.html', hubPage()], ...CALCULATORS.map((c) => [`calculators/${c.slug}/index.html`, calculatorPage(c)])];
// The calculator block of public/sitemap.xml, between its markers. Generated
// here so a calculator added to CALCULATORS is in the sitemap without anyone
// having to remember. lastmod is a calculator's own `updated`, else UPDATED.
const sitemapFile = resolve(siteDir, 'public/sitemap.xml');
const sitemapEntry = (path, lastmod, priority) =>
  `  <url>\n    <loc>${ORIGIN}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>\n`;
const sitemapBlock = sitemapEntry('/bar-path-app/', UPDATED, '0.8')
  + sitemapEntry('/calculators/', UPDATED, '0.8')
  + CALCULATORS.map((c) => sitemapEntry(`/calculators/${c.slug}/`, c.updated ?? UPDATED, '0.7')).join('');
const sitemapNow = readFileSync(sitemapFile, 'utf8');
const markers = /(  <!-- calculators:start[^\n]*-->\n)[\s\S]*?(  <!-- calculators:end -->)/;
if (!markers.test(sitemapNow)) throw new Error('public/sitemap.xml is missing the calculators:start / calculators:end markers');
const sitemapNext = sitemapNow.replace(markers, (_, a, b) => a + sitemapBlock + b);
pages.push(['public/sitemap.xml', sitemapNext]);

const check = process.argv.includes('--check');
let stale = [];
for (const [rel, html] of pages) {
  if (rel.endsWith('.xml')) { /* the sitemap: no copy checks */ } else if (/[\u2013\u2014]/.test(html)) throw new Error(`${rel} contains an em or en dash`);
  else if (/olympic/i.test(html)) throw new Error(`${rel} mentions "Olympic"`);
  const file = resolve(siteDir, rel);
  if (check) {
    if (!existsSync(file) || readFileSync(file, 'utf8') !== html) stale.push(rel);
  } else {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
  }
}
if (check && stale.length) {
  console.error(`Stale calculator pages, run: node scripts/calculators/build.mjs\n  ${stale.join('\n  ')}`);
  process.exit(1);
}
console.log(check ? `calculator pages and sitemap up to date (${pages.length - 1} pages)` : `wrote ${pages.length - 1} calculator pages and the sitemap entries`);

