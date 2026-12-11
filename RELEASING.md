# Releasing the website and the guides with an app release

**Nothing publishes by itself.** The website and guides show nothing from a new app version until that version is live
in **both** the App Store and Google Play (David, 2026-12-05 and 2026-12-11). Content for the next app release is tagged
`next`, never a version number, so it can be merged at any time and stays hidden.

## Release day

1. Confirm in both store consoles that the new version is live: App Store (public listing) and Google Play
   (production track, "Available").
2. Check that this version really contains what is tagged `next`. A hotfix cut from an older release does not:
   do **not** run the release for it.
3. Run the workflow, with the version (or ask Claude: "1.9 is live in both stores"):
   `gh workflow run auto-release.yml -f version=1.9`
4. Check the live site and `/help/`.

The workflow (`.github/workflows/auto-release.yml`) then:

1. runs `tools/promote-release.mjs <version>`: every `since next` / `until next` marker, `since: "next"` page,
   `released('next')`, `*.next.json` data file and `release/next/` folder becomes that version, the version is added to
   `RELEASES` and becomes `DEFAULT_RELEASE`;
2. commits that to `main` as "Release: the site and guides describe the app <version> (auto-release)";
3. starts the "Deploy site to GitHub Pages" workflow.

| Build | What the site and guides show |
|---|---|
| `APP_RELEASE` unset (normal, also in CI) | `DEFAULT_RELEASE`: what is live in the App Store |
| `APP_RELEASE=next` | also everything waiting for the next release (preview only, never deploy this) |
| `APP_RELEASE=1.5` (any listed version) | that older release, for a rollback |

The deploy fails (`tools/release-guard.mjs`) if anything for a release that has not been reached is still in the output.

## Release hold (optional extra lock)
`release-hold.json` at the repo root, `{"hold": true, "reason": "..."}`, blocks the workflow and the promote script even
when run by hand. A file that cannot be parsed counts as a hold. It is not needed in the normal flow.
`tools/preview-release.sh` sets `RELEASE_PREVIEW=1` so a local preview of `next` passes the guard while held.

## Look before release day
`tools/preview-release.sh` (default `next`), then open http://localhost:4173/. It builds both sites as the next release
will show them and serves them locally. Nothing is deployed.

## Accessibility check before release
After building both sites (the same two builds `tools/preview-release.sh` does), run `npm run a11y --prefix site`. It serves
`site/dist` with `help/dist` mounted at `/help`, opens every page in headless Chrome (the puppeteer already in `site/`),
injects axe-core and prints each violation with its selector. It exits 1 on any violation. `A11Y_ONLY=/help/` limits the
pages. It is dev-only: axe-core is a devDependency and nothing is added to the shipped output. Known open findings are
the Starlight search button name and the duplicate "Android" aside label in the guides; fix or justify anything new
before releasing.

## By hand, when needed
- **Undo:** set the repository variable `APP_RELEASE` to the old version and run "Deploy site to GitHub Pages" (the
  variable wins over the default). Delete the variable once fixed, or it pins the site.
- **Static files** in `site/public/` (`llms.txt`, `sitemap.xml`) cannot be gated: update them after the release.
- Barforge Powerlifting's site (barforge-powerlifting-web) has no release gate yet.

## How content is tagged (for the next release too)
- **Guide text:** wrap it in `<!-- since next -->` and `<!-- /since -->` (block: own line, blank line around; or inline in a paragraph). Whole page: `since: "next"` in the frontmatter. See `help/src/plugins/remark-since.mjs`. Alt text cannot hold markers, so wrap the whole image.
- **Guide text a release removes:** wrap it in `<!-- until next -->` and `<!-- /until -->`. It is kept until the next release and dropped from then on. Pair it with a `since next` block to replace a passage on release day. Same placement rules; the guard fails the deploy if either kind of marker is left in the output.
- **Site copy:** `import { released } from '../lib/release'`, then `released('next') ? ... : ...` (see the Technique fact in `Engine.jsx`). `site/vite.config.js` folds each `released('<literal>')` call into `true` or `false` at build time, so unreleased copy is not in the shipped JavaScript either. Use a literal version string in the call, never a variable. A video whose subject a release removed is listed in `RETIRED` in `Watch.jsx` and leaves the gallery at that release.
- **Static files** in `site/public/` (`llms.txt`, `sitemap.xml`) cannot be gated: they change in the release commit itself.
- **Page images:** the home page uses stills from the videos, never app screenshots: `still('F3', 1)` from `site/src/lib/stills.js` renders through `StillShot` (`Chrome.jsx`). The data is `site/src/data/stills.<release>.json`, written by `scripts/v2/web-export.mjs` (`STILL_ONLY` lists items that need stills but no video). A missing still throws at build time, so a slot can never render empty. The page order is Hero (overview video and a still), proof strip, Watch, Arc, Engine, Record, Pricing, FAQ, Contact, with a download row after Watch and after Record.
- **Videos and stills:** the gallery lives in `site/src/sections/Watch.jsx` and is fed by `site/src/data/videos.<release>.json`, written by the video project (`scripts/v2/web-export.mjs`: tab layout, `since`, `replaces`). Files for a later release are staged in `site/release/<v>/` and `help/release/<v>/` (they mirror the root of the build output) and are copied into the build only when the flag reaches that version (`tools/release-assets.mjs`). Re-run the export after changing videos, and commit the result.
- **Pro list order:** `site/src/data/pro-list-order.json` is the app paywall's order, written from barforge's feature value scores by `docs/product/tools/feature_value.py --write-surfaces` (run in barforge with `BARFORGE_WEB` pointing here). `Pricing.jsx` sorts its Pro list by it, so never reorder that list by hand; the barforge gate (`85-pricing-lists`) fails when this copy differs from barforge's.
- **A new release:** nothing to add. Tag its content `next`; the release workflow fills in the number. Never tag a guessed version.
- **Local builds:** `APP_RELEASE=next npm run build` in `site/` and in `help/`. The Help build clears the Astro cache every time, because Astro caches rendered Markdown by file content and would otherwise reuse the old release's pages.

## Needs a decision (not gated yet)
- The home page and guides already sell **Technique Doctor** and **Strength ratios**, which the release notes list as 1.5 additions (earlier versions may have had a smaller form).
- Guide items the release notes do not settle: Classic Systems, "How this session was built" cards, Save as routine, Exercise variety, Reset Your Numbers, Film Room grading level, the order of lights and grade in Film a lift, and the Terms tick on Skip in getting started.
- Screenshots in the guides (tools hub, locker, workout builder, log book) may show 1.5 screens.
