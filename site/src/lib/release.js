/* The release flag, as the page sees it. The value is baked in at build time from tools/release.mjs (APP_RELEASE:
   1.6 = what is live on both stores, the default). Content tagged "since <v>" is only rendered once the flag reaches <v>,
   and its files are only copied into the build then (site/release/<v>, tools/release-assets.mjs).
   The release workflow is run by hand once a version is live in both stores, see RELEASING.md at the repo root. */
export const APP_RELEASE = __APP_RELEASE__;

// "next" (content waiting for the next release, tools/release.mjs) sorts above every version.
const parse = (v) => (String(v).trim() === 'next' ? [Infinity] : String(v).trim().split('.').map((n) => parseInt(n, 10) || 0));
const compare = (a, b) => {
  const [x, y] = [parse(a), parse(b)];
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (x[i] ?? 0) - (y[i] ?? 0);
    if (d) return d;
  }
  return 0;
};

/** True when content tagged `since` belongs to the release being built. No tag means always. */
export const released = (since) => !since || compare(APP_RELEASE, since) >= 0;
