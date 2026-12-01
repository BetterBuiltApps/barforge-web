// The smart link at barforgeweightlifting.com/get. One URL for every video description,
// QR code, and social bio link, so a store listing change or an Android
// launch never means re-cutting a caption or re-printing a code. Reads
// SITE.links.appStore and SITE.android from config.js, the same source every
// other CTA on the site reads, and detectDevice from lib/device.js, the same
// sniffing AppStoreButton/HealthBadge (Chrome.jsx) use, so there is nothing
// here to keep in sync by hand.
import { SITE } from './config.js';
import { detectDevice } from './lib/device.js';

const device = detectDevice();

// Where the visitor came from, e.g. ?src=calc-sinclair from a calculator page.
// Google Play keeps it as the install referrer, so Play Console can show which
// page brought installs. The App Store has no equivalent without a campaign
// provider token, so the iOS link is left as it is.
const src = new URLSearchParams(location.search).get('src');
const withReferrer = (url) => {
  if (!src || !/^[a-z0-9-]{1,64}$/.test(src)) return url;
  const u = new URL(url);
  u.searchParams.set('referrer', `utm_source=barforgeweightlifting.com&utm_medium=web&utm_campaign=${src}`);
  return u.toString();
};
const playStoreUrl = SITE.android.playStoreUrl && withReferrer(SITE.android.playStoreUrl);

function redirect(url) {
  location.replace(url);
}

if (device === 'ios') {
  redirect(SITE.links.appStore);
} else if (device === 'android' && SITE.android.released && SITE.android.playStoreUrl) {
  redirect(playStoreUrl);
} else {
  // Desktop, an unreleased Android visitor, or UA sniffing that guessed
  // wrong: show both paths instead of guessing again. Honest UI over a
  // confident redirect to the wrong store, or to a Play listing that
  // doesn't exist yet.
  const root = document.getElementById('get-root');
  root.hidden = false;
  root.querySelector('.get-ios a').href = SITE.links.appStore;

  const android = root.querySelector('.get-android');
  if (SITE.android.released && SITE.android.playStoreUrl) {
    android.innerHTML = `<a href="${playStoreUrl}"><img src="/${SITE.googlePlayBadgeSrc}" alt="Get it on Google Play" width="171" height="66" /></a>`;
  }
}
