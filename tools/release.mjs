// The release flag. One value, APP_RELEASE, says which app version the website and the how-to guides describe.
// Both builds (site/ and help/) read it, so one switch changes both.
//
//   APP_RELEASE=1.6   what is live on the App Store and Google Play today (the default when the variable is not set)
//   APP_RELEASE=1.2   the iPhone release before it, kept so a bad deploy can be rolled back
//
// In CI it comes from the repository variable APP_RELEASE (Settings > Secrets and variables > Actions > Variables).
// To release the next version: set the variable to it, then run the "Deploy site to GitHub Pages" workflow. See RELEASING.md.
// Locally: `APP_RELEASE=1.2 npm run build`. Unreleased content is removed from the build output, not just hidden,
// and tools/release-guard.mjs fails the deploy if any of it is still in dist while the flag is off.
//
// Versions that were never submitted (1.3, 1.4) are not in the list on purpose: tag content with the release that
// actually ships it. To add a release (say 1.6), append it here, then tag content "since 1.6".

export const RELEASES = ['1.2', '1.5', '1.6', '1.7'];
export const DEFAULT_RELEASE = '1.6';

const parse = (v) => String(v).trim().split('.').map((n) => parseInt(n, 10) || 0);
export const compareVersions = (a, b) => {
  const [x, y] = [parse(a), parse(b)];
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (x[i] ?? 0) - (y[i] ?? 0);
    if (d) return d;
  }
  return 0;
};

const raw = (process.env.APP_RELEASE ?? '').trim();
if (raw && !RELEASES.includes(raw)) {
  throw new Error(`APP_RELEASE="${raw}" is not a known release. Known: ${RELEASES.join(', ')}. (Typo? Add new releases to tools/release.mjs.)`);
}
export const APP_RELEASE = raw || DEFAULT_RELEASE;

/** True when content tagged `since` is part of the release being built. No tag means always. */
export const released = (since) => !since || compareVersions(APP_RELEASE, since) >= 0;
