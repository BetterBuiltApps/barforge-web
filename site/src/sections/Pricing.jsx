import React from 'react';
import { Card, Icon } from '../design-system';
import { siteWrap, SiteHead, AppStoreButton } from './Chrome';
import { SITE } from '../config';
import { asset } from '../lib/asset';
import { released } from '../lib/release';
import PRO_LIST_ORDER from '../data/pro-list-order.json';
import { useNearScreen } from '../lib/useNearScreen';

/* What Pro unlocks, from the app's Pro card: barforge shared/contracts/store.json paywallBullets. The barforge gate
   (scripts/gate.d/85-pricing-lists.sh) fails when the list between the pro-list markers misses a feature the app sells.
   From 1.6 the library is 16 built-in programs and every one but Beginner Foundation is Pro, so "the other four
   programs" is a 1.2 fact and stays behind the release flag (RELEASING.md).
   Order: the list is shown in the paywall's order, which barforge writes from its feature value scores
   (docs/product/tools/feature_value.py --write-surfaces) into src/data/pro-list-order.json. Each item names the
   ProFeature raw values it sells (features) and sorts by the first of them in that file, so the Pricing list and the
   app's Pro card always match. Edit the words here; never reorder by hand. */
const V16 = released('1.6');
// Analyze with AI and Gym Branding ship in the next release (barforge shared/contracts/whats-new.json), so they are tagged
// next, never a version number (RELEASING.md).
const V17 = released('1.8');

const PRO_V16_ITEMS = [ /* pro-list:start */
  { features: ['unlimitedBarPath', 'compareLifts'], text: 'Unlimited bar-path analyses, with side-by-side compare and rep consistency' },
  { features: ['techniqueHistory'], text: 'Technique Doctor reading your last 20 filmed lifts, not just your last 5' },
  { features: ['premiumPrograms'], text: released('1.11') ? '21 more programs, including First Meet, Jerk Specialty, Comeback and four Classic Systems' : '15 more programs, from Daily Max and Wave Loading to four Classic Systems' },
  { features: ['customPrograms', 'complexBuilder'], text: 'Build your own programs and complexes' },
  { features: ['meetDay'], text: 'Meet Planner and Meet Day: blocks back from your meet, warm-up pacing and the attempt board' },
  { features: ['cycleReport'], text: 'The cycle report when a program ends' },
  { features: ['strengthDrivers'], text: 'Strength Drivers: the full breakdown of what is moving your lifts' },
  { features: ['vbtImport'], text: 'Import data from a VBT sensor you already own' },
  ...(V17 ? [
    { features: ['aiExport'], text: 'Analyze with AI: your log as one file for ChatGPT or Claude, with you choosing what goes in' },
    { features: ['gymBranding'], text: 'Gym Branding: your gym logo, colour and name on the app and your shared clips' },
  ] : []),
  ...(released('1.11') ? [
    { features: ['drillPrescriptions'], text: 'Drills for your faults: when a fault keeps coming back, your program day offers the drill for it, added in one tap' },
    ...(released('1.11') ? [{ features: ['plateauBreaker'], text: 'Plateau breaker: when a lift stops moving, get a 4-week block built to restart it' }] : []),
    ...(released('1.11') ? [{ features: ['trainingReports'], text: 'Training reports: a monthly report, an 8-week technique report and a printable book of your year' }] : []),
  ] : []),
/* pro-list:end */ ];

/* Position of an item in the paywall order: its best-placed feature. An unknown feature sorts last, keeping file order. */
const rankOf = (item) => Math.min(...item.features.map((f) => {
  const i = PRO_LIST_ORDER.weightlifting.indexOf(f);
  return i < 0 ? Number.MAX_SAFE_INTEGER : i;
}));
const PRO_V16 = PRO_V16_ITEMS
  .map((item, index) => ({ item, index }))
  .sort((a, b) => rankOf(a.item) - rankOf(b.item) || a.index - b.index)
  .map(({ item }) => item.text);

export function Pricing() {
  const [bgRef, bgNear] = useNearScreen();
  const { free, pro } = SITE.pricing;
  const tiers = [
    { t: free.name, price: free.price, note: 'Everything you need to train, forever, no account required.', highlight: false, items: [
      'Unlimited training log and history',
      'The adaptive daily workout builder, shaped by your own training record',
      'Beginner Foundation, the full 10-week program',
      'Technique Doctor, including recent-lift technique diagnosis',
      'PR tracker, exercise library, and every training calculator',
      'Warm-up generator',
      'Three bar-path video analyses every month',
      ...(V16 ? [
        'Learn the Lifts, step by step',
        'Import your history from a spreadsheet, CSV, Hevy or Strong',
        'Home Screen widgets for your next session and best lifts',
        'Body: log an injury, and your sessions work around it stage by stage',
      ] : []),
      ...(V17 ? [
        'Your year of training as a calendar, and a shareable card of your top lifts',
        'Share a finished workout as text or PDF',
        'Explore: every feature by job, with a how-to guide for each',
      ] : []),
      'Levels, streaks, badges, and Apple Health or Health Connect sync',
    ] },
    { t: pro.name, price: pro.monthly, sub: pro.yearly, note: 'The coaching: full video analysis and the rest of the programs.', highlight: true, items: V16 ? PRO_V16 : [
      'Unlimited bar-path analyses, with side-by-side compare',
      'Full Technique Doctor history',
      'The other four programs: Strength, Specification, Peak, and Masters',
      'Meet Day: warm-up pacing and the attempt board',
      'Import data from a VBT sensor you already own',
    ] },
  ];
  return (
    <section id="pricing" ref={bgRef} style={{
      background: `linear-gradient(180deg, rgba(35,35,35,0.85) 0%, rgba(35,35,35,0.68) 45%, rgba(35,35,35,0.82) 100%),
        ${bgNear ? `url(${asset('assets/backgrounds/pricing-womens-clean.webp')})` : 'none'}`,
      backgroundSize: 'auto, cover',
      backgroundPosition: 'center, center 20%',
      backgroundRepeat: 'no-repeat',
      padding: 'clamp(60px,7vw,110px) 0',
    }}>
      <div style={{ ...siteWrap, display: 'grid', gap: 36 }}>
        <SiteHead center title="Everything you need to start is free." max={720}
          body={V16
            ? `Log your training, get an adaptive session every day, and run Beginner Foundation, free, forever. Pro adds unlimited video analysis, ${released('1.11') ? 21 : 15} more programs, and the Meet Planner and Meet Day.`
            : 'Log your training, get an adaptive session every day, and run Beginner Foundation, free, forever. Pro adds unlimited video analysis, the other four programs, and meet day.'} />
        <div className="pricing-grid">
          {tiers.map((tier) => (
            <Card key={tier.t} className={tier.highlight ? 'animated-border' : undefined}
              style={{
              background: 'var(--bg)', display: 'grid', gap: 14, alignContent: 'start',
              border: tier.highlight ? 'var(--border-accent-1)' : 'none',
            }}>
              <h3 style={{
                margin: 0, font: 'var(--type-label)', letterSpacing: 'var(--tracking-label)',
                textTransform: 'uppercase', color: tier.highlight ? 'var(--amber)' : 'var(--text-secondary)',
              }}>{tier.t}</h3>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ font: 'var(--type-title)', fontSize: 34, fontWeight: 'var(--weight-extrabold)', color: tier.highlight ? 'var(--amber)' : 'var(--text-primary)' }}>{tier.price}</span>
              </div>
              {tier.sub && <div style={{ font: 'var(--type-caption)', color: 'var(--text-tertiary)' }}>{tier.sub}</div>}
              <div style={{ font: 'var(--type-subheadline)', color: 'var(--text-secondary)', fontWeight: 600 }}>{tier.note}</div>
              <ul style={{ display: 'grid', gap: 8, marginTop: 4, padding: 0, listStyle: 'none' }}>
                {tier.items.map((i) => (
                  <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                    <Icon name="check" size={16} color={tier.highlight ? 'var(--amber)' : 'var(--make)'} style={{ marginTop: 3, flexShrink: 0 }} />
                    <span style={{ font: 'var(--type-subheadline)', color: 'var(--text-secondary)' }}>{i}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        {!SITE.released && (
          <p style={{ margin: 0, textAlign: 'center', font: 'var(--type-caption)', color: 'var(--text-tertiary)' }}>
            Pricing shown reflects planned launch pricing and may change before release.
          </p>
        )}
        <div style={{ display: 'grid', gap: 14, justifyItems: 'center', marginTop: 8 }}>
          {/* The Works with Apple Health badge lives in the hero, not here:
              Apple's guideline caps it at one per web page, and this is a
              single-page site. */}
          <AppStoreButton />
        </div>
      </div>
    </section>
  );
}
