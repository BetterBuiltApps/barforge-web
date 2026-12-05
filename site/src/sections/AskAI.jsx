import React from 'react';
import { siteWrap, SiteHead } from './Chrome';
import { Card } from '../design-system';
import { Reveal } from '../lib/Reveal';
import { released } from '../lib/release';

/* Analyze with AI ships in 1.7 (barforge shared/contracts/store.json, docs/product/analyze-with-ai-showcase-brief.md).
   The section is not rendered, and the guide link is not shipped, until the release flag reaches 1.7. Wording follows the
   brief: the app writes one file on the phone, the lifter's own assistant answers. No claim that the app analyses anything,
   no upload, no price, no comparison. */
const STEPS = [
  ['Pick the range', 'Last 12 weeks, last year or all time. Injuries and your name stay out unless you switch them on.'],
  ['Get one file', 'Your sessions, records, program and Strength Drivers, with notes that explain every number to the assistant.'],
  ['Attach it and ask', 'Open ChatGPT, Claude or Gemini, attach the file and ask. The app suggests three questions to start.'],
];

export function AskAI() {
  if (!released('1.7')) return null;
  return (
    <section id="ask-ai" style={{ padding: 'clamp(60px,7vw,110px) 0' }}>
      <div style={siteWrap}>
        <Reveal>
          <div className="split" style={{ '--split-cols': 'minmax(0,1fr) minmax(0,1fr)', alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: 22 }}>
              <p className="engine-card-tier engine-card-tier--pro">Pro</p>
              <SiteHead title="Ask an AI about your training." max={560}
                body="Your whole log, ready to ask. Pick a range and Barforge Weightlifting writes your sessions, records, program and Strength Drivers into one file. Attach it in the assistant you already use and ask what moved your lifts." />
              <p className="center-sm" style={{ margin: 0, font: 'var(--type-subheadline)', color: 'var(--text-secondary)' }}>
                The file is made on your phone and only leaves it when you share it. Videos and Health readings are never in it.
                The plain CSV export stays free.
              </p>
              <a className="engine-card-link" href="/help/start/analyze-with-ai/">How it works</a>
            </div>
            <div className="askai-steps">
              {STEPS.map(([title, body], i) => (
                <Card key={title} padding={22} style={{ background: 'var(--bg)', display: 'grid', gap: 8, alignContent: 'start' }}>
                  <p className="engine-card-tier">Step {i + 1}</p>
                  <h3 className="engine-card-title">{title}</h3>
                  <p className="engine-card-body">{body}</p>
                </Card>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
