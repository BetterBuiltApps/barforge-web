import React from 'react';
import { siteWrap, SiteHead } from './Chrome';
import { SITE } from '../config';
import { Reveal } from '../lib/Reveal';

/* Plain links to the free calculators, so visitors and search engines can reach each one from the homepage.
   The pages themselves are static (scripts/calculators/build.mjs). */
const PAGES = [
  ['one-rep-max', '1RM calculator', 'Estimate your max from a lighter set'],
  ['percentage-chart', 'Weightlifting percentage chart', 'Working weights from 50 to 105 percent'],
  ['strength-ratios', 'Strength ratios', 'Squats and pulls against your classic lifts'],
  ['sinclair', 'Sinclair calculator', 'Score your total for your bodyweight'],
  ['robi-points', 'Robi points calculator', 'Your total on the Robi scale'],
  ['bodyweight-multiple-calculator', 'Bodyweight multiple', 'Your lifts as multiples of bodyweight'],
];

export function Calculators() {
  return (
    <section id="calculators" style={{ padding: 'clamp(60px,7vw,110px) 0' }}>
      <div style={{ ...siteWrap, maxWidth: 760, display: 'grid', gap: 24 }}>
        <Reveal>
          <SiteHead title="Free weightlifting calculators." body="They run in your browser, with no account." />
        </Reveal>
        <ul className="calc-links">
          {PAGES.map(([slug, name, what]) => (
            <li key={slug}>
              <a href={`${SITE.links.calculators}${slug}/`}><strong>{name}</strong><span>{what}</span></a>
            </li>
          ))}
        </ul>
        <p style={{ margin: 0 }}><a href={SITE.links.calculators}>See all the calculators</a></p>
      </div>
    </section>
  );
}
