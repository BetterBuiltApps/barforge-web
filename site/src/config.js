/* Barforge Weightlifting landing page, configuration. The app is live on the App Store,
   so every CTA on the site reads from `released` below and shows the real
   download badge and listing link. Flip back to false only if the listing
   is ever pulled. */

export const SITE = {
  // Every CTA on the site reads from this one flag.
  released: true,
  // The brand slogan. Used by the hero h1 and the footer. The page title
  // (index.html) now leads with a plain-language descriptor for search.
  slogan: 'Snatch. Clean & Jerk. Measured.',
  pricing: {
    free: { name: 'Free', price: '$0' },
    pro: { name: 'Pro', monthly: '$12.99/mo', yearly: '$99.99/yr' },
  },
  // App Store Connect provider token (the `pt` of a campaign link: App Store Connect, the app, App Analytics, Sources, Campaigns, create a
  // campaign link and copy `pt=` from it). It identifies the account, is not a secret (it appears in every campaign link), and is set from the
  // links generated 2026-12-05 (campaigns tiktok, instagram, youtube, facebook). Empty would leave the App Store URL as it is.
  appStoreProviderToken: '129187464',
  // The Brevo sign-up form address under the calculator results. It is public (the page posts to it), not a key.
  signupFormAction: 'https://9844fff5.sibforms.com/serve/MUIFALhM_D2ddt27x6WXXDksKfxl1NUt_w6HIBSfj9qdrrRgxEarVKBq3ctB6asXnFlIZnXgQ1HFcddTCJ4lyo9XkjV_-Lzt0HbHo_TNvzgL0sD5ohaKlDwpNHdRmkEzr_fFGeyoqyJJ5jWOc2qQGnvWk9yB3-VERTeFpkeq231cBAoVfLlwJOeYLC0cTtDNTMMiWOi5c4ROItS-WQ==',
  links: {
    appStore: 'https://apps.apple.com/us/app/barforge-weightlifting/id6804514003',
    // Real pages now, built from legal/*.md by tools/legal/build.py and served
    // as their own static files (see the multi-page input in vite.config.js).
    // These were '#privacy' and '#terms', in-page anchors matching no element,
    // so both rendered as real links and did nothing; the footer still omits
    // any link whose target is null, which is what carried them until the
    // documents existed.
    //
    // The privacy URL is the one App Store review asks for.
    // The how-to guides: a separate Astro build that deploy.yml copies into
    // dist/help (see help/README.md).
    help: '/help/',
    // The free calculators (scripts/calculators/build.mjs), static pages of their own.
    calculators: '/calculators/',
    // The device-detecting smart link (get.js): one store for a phone, both
    // badges for anyone else.
    get: '/get/',
    privacy: '/privacy/',
    terms: '/terms/',
    // Left empty on purpose. instagram.com/barforge belongs to an unrelated company
    // ("Barforge LTD"), not to us, and the TikTok handle is not claimed yet. Set both
    // to our real profiles once they exist: the footer icons, the Organization
    // sameAs in StructuredData.jsx and public/llms.txt all depend on them.
    instagram: 'https://www.instagram.com/barforgeapp/',
    tiktok: 'https://www.tiktok.com/@barforgeapp',
    facebook: 'https://www.facebook.com/profile.php?id=61596798436233',
    youtube: 'https://www.youtube.com/@BarforgeWeightlifting',
    // No `support` mailto any more. It sent people out to a mail client, which
    // most never came back from, and the contact form is now the one route in.
    // The footer drops any link whose href is missing, so nothing else changed.
    //
    // Google Play listing for the Android app. Gated by `android.released`
    // below, which /get (get.js) and AppStoreButton (Chrome.jsx) read.
    playStore: 'https://play.google.com/store/apps/details?id=com.betterbuiltapps.liftinglab',
  },
  // Mirrors `released` above, but for the Android app. /get (the smart link
  // at barforgeweightlifting.com/get) reads this to decide whether an Android visitor
  // gets sent to a real Play Store listing or sees a "coming soon" message.
  // The app is live on Google Play, so this is true. Flip it back to false
  // only if the listing is ever pulled.
  android: {
    released: true,
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.betterbuiltapps.liftinglab',
  },
  // The contact form posts here. Web3Forms relays a plain form POST as email,
  // which is the whole reason a static Pages site can take messages at all.
  contact: {
    endpoint: 'https://api.web3forms.com/submit',
    // Public by design. A Web3Forms access key is a client-side identifier, the
    // same class of thing as a Stripe publishable key: it ships in the bundle
    // whatever we do with it, so there is nothing here to hide and no .env to
    // add. Rotate it in the Web3Forms dashboard if it ever attracts spam.
    accessKey: 'cd2da567-17a7-4cfb-834a-88534b13fa37',
    subject: 'Barforge Weightlifting site: new message',
  },
  // Official badge, US/UK English, white lockup (product owner's call, over
  // the black lockup Apple states as its preferred default). The App Store
  // Marketing Guidelines only permit this specific badge, "Download on the
  // App Store", once the app is actually released. `released` is true now
  // that the listing is live, so AppStoreButton (Chrome.jsx) renders this
  // artwork, linked to `links.appStore` above.
  appStoreBadgeSrc: 'assets/app-store-badge-white.svg',
  // The black lockup, for when the Google Play badge sits beside it (desktop
  // visitors see both stores, see AppStoreButton in Chrome.jsx, and /get).
  appStoreBadgeBlackSrc: 'assets/app-store-badge-black.svg',
  // Official "Get it on Google Play" badge (English, generic), downloaded from
  // play.google.com/intl/en_us/badges/. Scale only: Google's brand guidelines
  // forbid recoloring or redrawing it. The PNG ships with its required clear
  // space baked in, so it is rendered at 1.5x the visible badge height.
  googlePlayBadgeSrc: 'assets/google-play-badge.png',
  ctaPrimary: 'Download on the App Store',
  // "Works with Apple Health" badge. Unlike the App Store badge this does not
  // wait on `released`, HealthKit sync is a real, shipped feature today, not a
  // pending listing, so the badge can go up as soon as the artwork exists.
  //
  // Apple does not let this artwork be self-served the way the App Store
  // badge's generator does: it requires an active Apple Developer Program
  // membership and a signed Developer Artwork License Agreement for Works
  // with Apple Health, then the file downloads from
  // developer.apple.com/licensing-trademarks/works-with-apple-health/.
  // There is no substitute for the real file: hand-drawing this mark would be
  // a trademark violation, not a placeholder.
  //
  // Guidelines worth knowing before it ships: white-with-outline-rule is the
  // only color variant, minimum on-screen height is 30px, clear space is 1/4
  // of the badge's height on every side, one badge maximum per web page (it
  // lives in the hero only, not duplicated in Pricing), it must sit in a
  // subordinate position associated with a specific HealthKit feature (never
  // a general "About us" placement), and never alongside a bare Apple logo.
  // Pairing it with the App Store badge itself in one CTA row is fine, that
  // rule is about the standalone Apple logo mark, not Apple's own official
  // App Store badge. The real artwork now lives at `healthBadgeSrc` (downloaded
  // under the Developer Artwork License Agreement for Works with Apple
  // Health, which grants use for marketing HealthKit-enabled apps and,
  // unlike the App Store badge, does not require a live App Store listing),
  // so this is true.
  healthBadgeReady: true,
  healthBadgeSrc: 'assets/works-with-apple-health-badge.svg',
};
