// The smart link at barforgeweightlifting.com/get. One URL for every video description,
// QR code, and social bio link, so a store listing change or an Android
// launch never means re-cutting a caption or re-printing a code. Reads
// SITE.links.appStore and SITE.android from config.js, the same source every
// other CTA on the site reads, and detectDevice from lib/device.js, the same
// sniffing AppStoreButton/HealthBadge (Chrome.jsx) use, so there is nothing
// here to keep in sync by hand.
import { SITE } from './config.js';
import { detectDevice } from './lib/device.js';
import { parseSrc, playUrl, appStoreUrl } from './lib/campaign.js';

const device = detectDevice();

// Where the visitor came from, e.g. ?src=tiktok from a bio link, ?src=yt-v2 from one video's description, or ?src=calc-sinclair from a
// calculator page. lib/campaign.js turns the tag into store-native attribution: the Google Play install referrer, and an App Store
// campaign link once SITE.appStoreProviderToken is set. Nothing is recorded on this page, so no consent banner is involved.
const src = parseSrc(location.search);
const appStoreLink = appStoreUrl(SITE.links.appStore, src, SITE.appStoreProviderToken);
const playStoreUrl = SITE.android.playStoreUrl && playUrl(SITE.android.playStoreUrl, src);

function redirect(url) {
  location.replace(url);
}

if (device === 'ios') {
  redirect(appStoreLink);
} else if (device === 'android' && SITE.android.released && SITE.android.playStoreUrl) {
  redirect(playStoreUrl);
} else {
  // Desktop, an unreleased Android visitor, or UA sniffing that guessed
  // wrong: show both paths instead of guessing again. Honest UI over a
  // confident redirect to the wrong store, or to a Play listing that
  // doesn't exist yet.
  const root = document.getElementById('get-root');
  root.hidden = false;
  root.querySelector('.get-ios a').href = appStoreLink;

  const android = root.querySelector('.get-android');
  if (SITE.android.released && SITE.android.playStoreUrl) {
    android.innerHTML = `<a href="${playStoreUrl}"><img src="/${SITE.googlePlayBadgeSrc}" alt="Get it on Google Play" width="171" height="66" /></a>`;
  }
}
