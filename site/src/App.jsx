import React from 'react';
import { MotionConfig } from 'motion/react';

import { SiteNav } from './sections/Chrome';
import { Hero } from './sections/Hero';
import { Arc } from './sections/Arc';
import { Engine } from './sections/Engine';
import { AskAI } from './sections/AskAI';
import { Watch } from './sections/Watch';
import { Record } from './sections/Record';
import { ProofStrip, DownloadRow } from './sections/Conversion';
import { Pricing } from './sections/Pricing';
import { FAQ, SiteFooter } from './sections/FAQFooter';
import { Contact } from './sections/Contact';
import { Calculators } from './sections/Calculators';
import { StructuredData } from './lib/StructuredData';
import { LightboxProvider } from './lib/Lightbox';

function App() {
  return (
    <LightboxProvider>
      <StructuredData />
      {/* First thing in the tab order. The nav is sticky and the page is one
          long scroll, so without this a keyboard user tabs the whole nav on
          every visit. Visually hidden until focused, see .skip-link. */}
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteNav />
      {/* Order is the argument: the promise and the overview video first (Hero), then proof straight away (ProofStrip), then every
          area on video (Watch), then the cycle from twelve weeks out to the platform (Arc), the engine that shapes every session
          (Engine) and the record it leaves (Record). One download ask follows that walkthrough; the hero badges open the page and Pricing closes the asks. Pricing and FAQ close because they
          answer questions the page has by then earned the right to be asked. Contact is last for the same reason. */}
      <main id="main">
        <Hero />
        <ProofStrip />
        <Watch />
        <Arc />
        <Engine />
        <AskAI />
        <Record />
        <DownloadRow />
        <Pricing />
        <FAQ />
        <Calculators />
        <Contact />
      </main>
      <SiteFooter />
    </LightboxProvider>
  );
}


/** The whole tree, exactly as both entries render it. main.jsx hydrates it and
 * entry-server.jsx renders it to a string at build time (scripts/prerender.mjs):
 * one definition, so the static HTML is React's own first render and
 * hydration can reuse it instead of rebuilding the page. */
export function Root() {
  return (
    <React.StrictMode>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </React.StrictMode>
  );
}
