// Campaign tags for the smart link at barforgeweightlifting.com/get (see get.js). One short tag, ?src=<tag>, says where a visitor came
// from; this turns it into the store-native attribution each store supports without any tracking script on the page:
//   Google Play  install referrer (utm_source, utm_medium, utm_campaign), shown in Play Console under acquisition reports
//   App Store    campaign link token (pt + ct + mt), shown in App Store Connect under App Analytics, Sources, Campaigns
// Both are privacy-preserving and need no consent banner. Tags are lowercase letters, digits and hyphens, at most 64 characters.
// Tag scheme used by the social videos (videos/social/ANALYTICS-RUNBOOK.md): a platform bio link is tiktok, instagram, youtube or facebook;
// a link that sits in one video's description is yt-<video id> or fb-<video id>, for example yt-v2.
const TAG = /^[a-z0-9-]{1,64}$/;
const PLATFORM = { tt: 'tiktok', tiktok: 'tiktok', ig: 'instagram', instagram: 'instagram', yt: 'youtube', youtube: 'youtube', fb: 'facebook', facebook: 'facebook' };

/** The validated tag from a query string, or null. */
export function parseSrc(search) {
  const v = new URLSearchParams(search).get('src');
  return v && TAG.test(v) ? v : null;
}

/** Social platform a tag belongs to ("yt-v2" gives "youtube"), or null for anything else (a calculator page, for example). */
export function platformOf(src) {
  return src ? (PLATFORM[src.split('-')[0]] ?? null) : null;
}

/** Google Play URL with the install referrer attached. Unchanged when there is no tag. */
export function playUrl(url, src) {
  if (!src || !url) return url;
  const social = platformOf(src);
  const u = new URL(url);
  u.searchParams.set('referrer', `utm_source=${social ?? 'barforgeweightlifting.com'}&utm_medium=${social ? 'social' : 'web'}&utm_campaign=${src}`);
  return u.toString();
}

/** App Store URL with Apple's campaign link parameters. Apple only attributes a campaign to the account that owns the provider token, so
 *  without one (config.js appStoreProviderToken) the URL is returned unchanged rather than carrying a tag that does nothing. */
export function appStoreUrl(url, src, providerToken) {
  if (!src || !providerToken || !url) return url;
  const u = new URL(url);
  u.searchParams.set('pt', providerToken);
  u.searchParams.set('ct', src.slice(0, 40));
  u.searchParams.set('mt', '8');
  return u.toString();
}
