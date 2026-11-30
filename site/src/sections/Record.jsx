import React from 'react';
import { siteWrap, SiteHead, StillShot } from './Chrome';
import { Reveal } from '../lib/Reveal';
import { still } from '../lib/stills';
import { released } from '../lib/release';

/* What your training leaves behind, in the order the feature-value study (barforge docs/product/feature-value-2026-11.md,
   stories 3, 6 and 7) ranks it: the grade and the one thing to fix on a filmed lift, then side-by-side Compare (Pro), then
   whether your technique is getting better over time. The Log Book and progress follow. Levels and badges are computed from
   the training log, so history counts from day one. Nothing here needs filling in. */
const BEATS = [
  {
    s: ['F4', 1],
    caption: 'A grade and one thing to fix',
    body: 'Film a lift and you get a grade out of 100 and the one fault the trace measured, with a cue and drills to fix it. If it cannot read the clip, it tells you instead of guessing.',
  },
  {
    s: ['PT1', 4],
    caption: 'Compare two lifts (Pro)',
    body: 'Put two lifts side by side and see what changed. Here the bar drifted 27 cm on the first lift and 15 cm on the best one.',
  },
  {
    s: ['N9', 2],
    caption: 'Getting better, or not',
    body: 'Each result is measured against your last lifts at a similar weight, so you can see whether your technique is actually getting better.',
  },
];

export function Record() {
  return (
    <section id="record" style={{
      background: 'radial-gradient(80% 100% at 88% 10%, rgba(245,166,35,0.10), transparent 60%), var(--surface)',
      padding: 'clamp(60px,7vw,110px) 0',
    }}>
      <div style={{ ...siteWrap, display: 'grid', gap: 'clamp(40px,5vw,64px)' }}>
        <Reveal>
          <SiteHead center title="A grade and one thing to fix, on every lift." max={680}
            body="Bar Trace reads the lift on your phone, with no sensor and no upload. Three analyses a month are free; Pro makes them unlimited and adds side-by-side compare." />
        </Reveal>
        <div className="record-row">
          {BEATS.map((b) => (
            <div key={b.caption} className="record-beat">
              <StillShot s={still(...b.s)} caption={b.caption} />
              <p className="record-beat-body">{b.body}</p>
            </div>
          ))}
        </div>
        <Reveal>
          <SiteHead center title="Every session counts." max={640}
            body={'Your PRs, your Log Book and your notes in one place. Levels, streaks and badges come from your real training, so your history counts from day one. Nothing to fill in.'
              + (released('1.6')
                ? ' Bring your old log with you from a spreadsheet, Hevy or Strong, and keep your next session and best lifts on a widget.'
                : '')} />
        </Reveal>
        <div className="record-row">
          <StillShot s={still('G1', 1)} />
          <StillShot s={still('G7', 1)} />
          <StillShot s={still('K4', 1)} />
          <StillShot s={still('K5', 1)} />
        </div>
      </div>
    </section>
  );
}
