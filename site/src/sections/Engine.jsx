import React from 'react';
import { siteWrap, SiteHead, StillShot } from './Chrome';
import { Card } from '../design-system';
import { Reveal } from '../lib/Reveal';
import { still } from '../lib/stills';
import { released } from '../lib/release';

/* Real sentences pulled from a live "how this session was built" card, not invented copy. The labels are the site's own
   grouping of the app's signals, not names the app uses. The Technique line names Technique Doctor, so it only appears once
   that feature is released (release flag, see RELEASING.md). */
const FACTS = [
  ['Effort', 'You trained 5 of the last 12 scheduled days.'],
  ['Pacing', 'Your last 8 sessions ran about 100 minutes against a 73 minute estimate.'],
  ['Fatigue', '9 of your last 9 misses came in the last third of a session.'],
  ...(released('1.5')
    ? [['Technique', 'Bar Trace caught "Bar Swung Away" twice on film. Technique Doctor named it, and today\'s session swaps in Segment Clean to fix it.']]
    : []),
  // Rest advice ships in the next release (store text: "Training on your own? Train now tells you whether you are rested for a heavy session").
  ...(released('1.8')
    ? [['Rest', 'Your last sessions and your age say you are rested enough for a heavy session today. A guideline, not a rule.']]
    : []),
];

/* Three more things the engine does, from the feature-value study's top ten (barforge docs/product/feature-value-2026-11.md:
   story 5 Body, story 9 Strength Drivers, story 8 complexes). Text cards: there is no still of Strength Drivers yet, and three
   cards of one shape read better than two phones and a gap. Each links to its guide. */
const CARDS = [
  {
    tier: 'Free',
    title: 'Sore knee? It trains around it.',
    body: 'Log the sore spot in Body and say where you are with it: protecting it, bringing it back, or rebuilding. Your sessions swap or soften the lifts that load it, and a quick pain check tells it when to ease back in. It changes your training, not your treatment.',
    href: '/help/more/locker/',
  },
  {
    tier: 'Pro',
    title: 'What is really moving your lifts?',
    body: 'Strength Drivers looks through your own log for the habits that go with your strongest weeks, like how you slept or how often you trained, and tells you what to try next. Patterns, not proof. The tile on Train is free; the full breakdown is Pro.',
    href: '/help/train/strength-drivers/',
  },
  {
    tier: 'Pro',
    title: 'Complexes, built and placed for you.',
    body: 'Chain lifts on one bar and it checks that each one flows into the next, then sets the weight from the part you are weakest at. Your daily sessions make room for them. Running a complex is free; building them is Pro.',
    href: '/help/train/complexes/',
  },
];

/* Next release: three more text cards, so the grid stays three across (3 + 3). Each links to its guide. All free. */
const NEXT_CARDS = [
  {
    tier: 'Free',
    title: 'The effort you log counts.',
    body: 'A hard set of six reps or fewer at RPE 8 or more now counts for what the effort says was left, so your training max and strength trend stop underselling you. Log half points too: 7.5, 8.5 and 9.5.',
    href: '/help/train/log-a-session/',
  },
  {
    tier: 'Free',
    title: 'Rested for a heavy day?',
    body: 'Training on your own? Train tells you whether you are rested for a heavy session, from your last sessions and your age, and from Health data if you use it. It is a guideline, not a rule.',
    href: '/help/train/build-a-workout/',
  },
  {
    tier: 'Free',
    title: 'Every feature, one tap away.',
    body: 'Explore lists everything the app does by job, with a search and an info button that opens the how-to guide for each one.',
    href: '/help/more/explore-features/',
  },
];

/* The release after 1.8: three more, so the grid stays three across. */
const LATER_CARDS = [
  {
    tier: 'Free',
    title: 'Your day, on one notebook page.',
    body: 'Open any session in the Log Book and read it the way lifters write it: one line per lift, a cross for a miss, a circle round a record. Share it as a picture.',
    href: '/help/train/notebook-page/',
  },
  {
    tier: 'Free',
    title: 'Back from a break? Eased in.',
    body: 'After more than four weeks away from a lift, its training max starts lower and climbs back over about four weeks of training, not in one session.',
    href: '/help/train/programs/',
  },
  {
    tier: 'Free',
    title: 'Set up before your first set.',
    body: 'First launch offers your gym and plates, rest and warm-ups, Health and calendar. All optional, and all changeable later.',
    href: '/help/start/getting-started/',
  },
];

export function Engine() {
  const cards = [...CARDS, ...(released('1.8') ? NEXT_CARDS : []), ...(released('next') ? LATER_CARDS : [])];
  return (
    <section id="engine" style={{ padding: 'clamp(60px,7vw,110px) 0' }}>
      <div style={siteWrap}>
        <Reveal>
          <div className="split" style={{ '--split-cols': 'minmax(0,1fr) minmax(0,1fr)', alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: 28 }}>
              <SiteHead title="It already knows how you train." max={560}
                body="Every day of that cycle starts here. Before it builds today's session, Barforge Weightlifting reads your last month: how often you trained, how long sessions ran, where your misses clustered. Then it scales volume, intensity and rest to match. It never rewrites your program, and it shows its work." />
              <dl className="engine-facts">
                {FACTS.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <p className="center-sm" style={{ margin: 0, font: 'var(--type-subheadline)', color: 'var(--text-secondary)' }}>
                A rough month never spirals: a floor stops it from easing a session below 70% of normal.
                Free, from the first session.
              </p>
            </div>
            <div className="shot-row">
              <StillShot s={still('B13', 2)} />
              <StillShot s={still('C3', 2)} caption="Every pick says why it is there" />
            </div>
          </div>
        </Reveal>
        <Reveal>
          <div className="engine-cards engine-lower">
            {cards.map((c) => (
              <Card key={c.title} padding={22} style={{ background: 'var(--bg)', display: 'grid', gap: 10, alignContent: 'start' }}>
                <p className={`engine-card-tier${c.tier === 'Pro' ? ' engine-card-tier--pro' : ''}`}>{c.tier}</p>
                <h3 className="engine-card-title">{c.title}</h3>
                <p className="engine-card-body">{c.body}</p>
                <a className="engine-card-link" href={c.href}>How it works</a>
              </Card>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
