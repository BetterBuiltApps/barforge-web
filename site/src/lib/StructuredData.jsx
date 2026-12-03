import React from 'react';
import { SITE } from '../config';
import { FAQ_ITEMS } from '../sections/FAQFooter';
import { released } from './release';

/* Renders four JSON-LD blocks. Plain <script> tags in the render tree
   rather than a head-manipulation effect, so they exist on first paint and
   flow straight into the build's prerendered snapshot (scripts/prerender.mjs)
   for crawlers that never run the JS at all.

   Prices come from SITE.pricing rather than being restated, so a pricing
   change here never drifts from what Pricing.jsx actually shows. FAQ_ITEMS
   is the same array FAQFooter.jsx renders, for the same reason. */

function priceToOffer(display) {
  const amount = parseFloat(display.replace(/[^0-9.]/g, ''));
  const period = display.includes('/yr') ? 'P1Y' : display.includes('/mo') ? 'P1M' : undefined;
  const offer = { '@type': 'Offer', price: amount, priceCurrency: 'USD' };
  if (period) offer.eligibleDuration = { '@type': 'QuantitativeValue', unitCode: period === 'P1Y' ? 'ANN' : 'MON' };
  return offer;
}

function jsonLd(id, data) {
  return (
    <script
      key={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function StructuredData() {
  const { free, pro } = SITE.pricing;

  const softwareApplication = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Barforge Weightlifting',
    '@id': 'https://barforgeweightlifting.com/#app',
    applicationCategory: 'HealthApplication',
    applicationSubCategory: 'Competitive weightlifting: snatch and clean & jerk',
    // Android is live on Google Play (SITE.android.released).
    operatingSystem: SITE.android.released ? 'iOS, Android' : 'iOS',
    image: 'https://barforgeweightlifting.com/assets/og.png',
    publisher: { '@id': 'https://barforgeweightlifting.com/#org' },
    featureList: [
      '12-week and peaking training cycles',
      'Frame-by-frame bar-path video analysis',
      'Technique Doctor diagnosis of missed lifts',
      'Adaptive daily workouts',
      'Meet Day warm-up pacing and attempt board',
      'Apple Health and Health Connect sync',
      // 1.6 additions (release flag, RELEASING.md).
      ...(released('1.6') ? [
        'Meet Planner with training blocks worked back from your meet',
        'Import training history from a spreadsheet, CSV, Hevy or Strong',
        'Home Screen widgets, and Lock Screen widgets and Siri on iPhone',
      ] : []),
    ],
    description: 'Snatch. Clean & Jerk. Measured. Film a lift and see where the bar went. Get the fix before your next set. Barforge Weightlifting programs your cycle and gets you through meet day. Built for competitive weightlifting: the snatch and the clean & jerk.',
    url: 'https://barforgeweightlifting.com/',
    // Same reasoning as AppStoreButton (Chrome.jsx): don't tell Google there
    // are live purchasable offers for an app that isn't in the App Store
    // yet. Google can surface `offers` as a price rich result, which would
    // be as misleading pre-release as showing the real download badge.
    ...(SITE.released && {
      downloadUrl: SITE.links.appStore,
      installUrl: SITE.links.appStore,
      offers: [
        { ...priceToOffer(free.price), name: free.name },
        { ...priceToOffer(pro.monthly), name: `${pro.name} monthly` },
        { ...priceToOffer(pro.yearly), name: `${pro.name} yearly` },
      ],
    }),
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  // Address matches legal/privacy-policy.md's Company Information section.
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://barforgeweightlifting.com/#org',
    name: 'Better Built Apps LLC',
    alternateName: 'Barforge Weightlifting',
    url: 'https://barforgeweightlifting.com/',
    logo: 'https://barforgeweightlifting.com/assets/mark.svg',
    // Only our own, claimed profiles. Omitted while none are set in config.js.
    ...([SITE.links.instagram, SITE.links.tiktok, SITE.links.facebook, SITE.links.youtube].filter(Boolean).length
      ? { sameAs: [SITE.links.instagram, SITE.links.tiktok, SITE.links.facebook, SITE.links.youtube].filter(Boolean) }
      : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: '7901 4th St N STE 300',
      addressLocality: 'St. Petersburg',
      addressRegion: 'FL',
      postalCode: '33702',
      addressCountry: 'US',
    },
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://barforgeweightlifting.com/#website',
    name: 'Barforge Weightlifting',
    url: 'https://barforgeweightlifting.com/',
    publisher: { '@id': 'https://barforgeweightlifting.com/#org' },
    inLanguage: 'en',
  };

  return (
    <>
      {jsonLd('ld-website', website)}
      {jsonLd('ld-software', softwareApplication)}
      {jsonLd('ld-faq', faqPage)}
      {jsonLd('ld-org', organization)}
    </>
  );
}
