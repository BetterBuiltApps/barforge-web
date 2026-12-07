// The release flag. One value, APP_RELEASE, says which app version the website and the how-to guides describe.
// Both builds (site/ and help/) read it, so one switch changes both.
//
// Content for a release that is not out yet is tagged "next" (`<!-- since next -->`, `since: "next"`,
// `released('next')`), never a version number: nobody has to know whether it ships as 1.7 or 2.0. The release is
// automatic. Every hour .github/workflows/auto-release.yml asks the App Store for the live version of Barforge
// Weightlifting; when it is newer than DEFAULT_RELEASE, tools/promote-release.mjs rewrites every "next" tag to that
// version, adds it to RELEASES, sets DEFAULT_RELEASE to it, commits to main and runs the deploy. See RELEASING.md.
//
//   APP_RELEASE unset   DEFAULT_RELEASE: what is live in the App Store (the normal case, also in CI)
//   APP_RELEASE=next    everything, including content waiting for the next release (preview: tools/preview-release.sh)
//   APP_RELEASE=1.5     an older release, for a rollback (repository variable APP_RELEASE plus a deploy run)
//
// Unreleased content is removed from the build output, not just hidden, and tools/release-guard.mjs fails the deploy
// if any of it is still in dist while the flag is below it.

export const NEXT = 'next';
// Released versions, oldest first, then NEXT. promote-release.mjs inserts each new version before NEXT.
export const RELEASES = ['1.2', '1.5', '1.6', '1.8', NEXT];
export const DEFAULT_RELEASE = '1.8';

// NEXT sorts above every version, so its content is only in a build made for NEXT itself.
const parse = (v) => (String(v).trim() === NEXT ? [Infinity] : String(v).trim().split('.').map((n) => parseInt(n, 10) || 0));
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
  throw new Error(`APP_RELEASE="${raw}" is not a known release. Known: ${RELEASES.join(', ')}. (Typo? Tag unreleased content "next"; versions are added by tools/promote-release.mjs.)`);
}
export const APP_RELEASE = raw || DEFAULT_RELEASE;

/** True when content tagged `since` is part of the release being built. No tag means always. */
export const released = (since) => !since || compareVersions(APP_RELEASE, since) >= 0;
