# Releasing the website and the guides with an app release

> **RELEASE HOLD (since 2026-12-05).** `release-hold.json` is committed with `"hold": true`. While it exists, the site and the guides
> publish nothing from the next release (1.7): the hourly auto-release does nothing, `tools/promote-release.mjs` refuses to run, and
> `tools/release-guard.mjs` fails a deploy that contains unreleased content. Content tagged `next` can be merged and deploys nothing
> new. See "Release hold" below for how to lift it.

**It is automatic.** Content for the next app release is tagged `next`, never a version number. Every hour the
workflow **Auto-release the site with the app** (`.github/workflows/auto-release.yml`) asks the App Store which
version of Barforge Weightlifting is live (`tools/live-version.mjs`, the public lookup, no key). When that version is
newer than `DEFAULT_RELEASE` in `tools/release.mjs`, it:

1. runs `tools/promote-release.mjs <version>`: every `since next` / `until next` marker, `since: "next"` page,
   `released('next')`, `*.next.json` data file and `release/next/` folder becomes that version, the version is added to
   `RELEASES` and becomes `DEFAULT_RELEASE`;
2. commits that to `main` as "Release: the site and guides describe the app <version> (auto-release)";
3. starts the "Deploy site to GitHub Pages" workflow.

So the site follows the App Store within about an hour of the release (the store's lookup can lag a little), whether the
release is called 1.7 or 2.0. Nothing needs to be remembered on release day.

| Build | What the site and guides show |
|---|---|
| `APP_RELEASE` unset (normal, also in CI) | `DEFAULT_RELEASE`: what is live in the App Store |
| `APP_RELEASE=next` | also everything waiting for the next release (preview only, never deploy this) |
| `APP_RELEASE=1.5` (any listed version) | that older release, for a rollback |

The deploy fails (`tools/release-guard.mjs`) if anything for a release that has not been reached is still in the output.

## Release hold
David's rule (2026-12-05): the website must show nothing from a new app version until that version is live in **both** the App
Store and Google Play. The hourly auto-release only sees the App Store, so a hold file stops it.

- **What the hold is:** `release-hold.json` at the repo root, `{"hold": true, "reason": "..."}`. A missing file, or `"hold": false`,
  means no hold. A file that cannot be parsed counts as a hold.
- **What it does:** `tools/live-version.mjs` reports `promote=false` (so the hourly workflow exits cleanly and its summary says it is
  held, with no App Store lookup), `tools/promote-release.mjs` exits with code 4, and `tools/release-guard.mjs` fails a deploy built
  for a release above `DEFAULT_RELEASE` and any `sitemap.xml` or `llms.txt` that names a page which only exists from the next release.
  Ordinary merges to `main` still deploy, but they build the live release (1.6 while held), so `next` content stays out.
- **Where the 1.7 text lives:** guide pages and passages tagged `since next`, site copy behind `released('next')`, and static-file
  additions in `site/release/next/` (`llms.txt.append`, `sitemap.xml.append`, appended by `tools/release-assets.mjs` only when the
  flag reaches that release). Never reorder `site/src/data/pro-list-order.json` by hand.
- **How to lift it (David, or Claude on David's say-so):**
  1. Confirm in the two store consoles that the new version is live: App Store (visible on the public listing) and Google Play
     (production track, "Available" on the Play listing). The version number must be the same on the site's side.
  2. In a PR, delete `release-hold.json` (or set `"hold": false`) and merge it. Nothing changes on the site yet.
  3. Actions, "Auto-release the site with the app", "Run workflow", type the version (for example `1.7`). It promotes every `next`
     to that version, commits to `main` and starts the deploy. (With the hold gone, the hourly run would do the same by itself once
     the App Store shows the version, so do steps 2 and 3 only after both stores are live.)
  4. Check the live site and `/help/`, and remove the `release-hold.json` mention at the top of this file.
- `tools/preview-release.sh` sets `RELEASE_PREVIEW=1` so a local preview of `next` passes the guard while held. Nothing else sets it.
- **Never** set the repository variable `APP_RELEASE=next` or run the deploy by hand while the hold is on: the guard fails it.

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
- **Release now** (Android ships first, or the App Store lookup is slow): Actions, "Auto-release the site with the app",
  "Run workflow", type the version in the box. Same steps as the automatic run.
- **Check now:** the same, with the box empty.
- **Undo:** set the repository variable `APP_RELEASE` to the old version and run "Deploy site to GitHub Pages" (the
  variable wins over the default). Delete the variable once fixed, or it pins the site.
- **Static files** in `site/public/` (`llms.txt`, `sitemap.xml`) cannot be gated: update them after the release.
- The App Store is the trigger, so the site waits for iOS. Barforge Powerlifting's site (barforge-powerlifting-web) has no
  release gate yet.

## How content is tagged (for the next release too)
- **Guide text:** wrap it in `<!-- since next -->` and `<!-- /since -->` (block: own line, blank line around; or inline in a paragraph). Whole page: `since: "next"` in the frontmatter. See `help/src/plugins/remark-since.mjs`. Alt text cannot hold markers, so wrap the whole image.
- **Guide text a release removes:** wrap it in `<!-- until next -->` and `<!-- /until -->`. It is kept until the next release and dropped from then on. Pair it with a `since next` block to replace a passage on release day. Same placement rules; the guard fails the deploy if either kind of marker is left in the output.
- **Site copy:** `import { released } from '../lib/release'`, then `released('next') ? ... : ...` (see the Technique fact in `Engine.jsx`). `site/vite.config.js` folds each `released('<literal>')` call into `true` or `false` at build time, so unreleased copy is not in the shipped JavaScript either. Use a literal version string in the call, never a variable. A video whose subject a release removed is listed in `RETIRED` in `Watch.jsx` and leaves the gallery at that release.
- **Static files** in `site/public/` (`llms.txt`, `sitemap.xml`) cannot be gated: they change in the release commit itself.
- **Page images:** the home page uses stills from the videos, never app screenshots: `still('F3', 1)` from `site/src/lib/stills.js` renders through `StillShot` (`Chrome.jsx`). The data is `site/src/data/stills.<release>.json`, written by `scripts/v2/web-export.mjs` (`STILL_ONLY` lists items that need stills but no video). A missing still throws at build time, so a slot can never render empty. The page order is Hero (overview video and a still), proof strip, Watch, Arc, Engine, Record, Pricing, FAQ, Contact, with a download row after Watch and after Record.
- **Videos and stills:** the gallery lives in `site/src/sections/Watch.jsx` and is fed by `site/src/data/videos.<release>.json`, written by the video project (`scripts/v2/web-export.mjs`: tab layout, `since`, `replaces`). Files for a later release are staged in `site/release/<v>/` and `help/release/<v>/` (they mirror the root of the build output) and are copied into the build only when the flag reaches that version (`tools/release-assets.mjs`). Re-run the export after changing videos, and commit the result.
- **Pro list order:** `site/src/data/pro-list-order.json` is the app paywall's order, written from barforge's feature value scores by `docs/product/tools/feature_value.py --write-surfaces` (run in barforge with `BARFORGE_WEB` pointing here). `Pricing.jsx` sorts its Pro list by it, so never reorder that list by hand; the barforge gate (`85-pricing-lists`) fails when this copy differs from barforge's.
- **A new release:** nothing to add. Tag its content `next`; the auto-release fills in the number. Never tag a guessed version.
- **Local builds:** `APP_RELEASE=next npm run build` in `site/` and in `help/`. The Help build clears the Astro cache every time, because Astro caches rendered Markdown by file content and would otherwise reuse the old release's pages.

## Needs a decision (not gated yet)
- The home page and guides already sell **Technique Doctor** and **Strength ratios**, which the release notes list as 1.5 additions (earlier versions may have had a smaller form).
- Guide items the release notes do not settle: Classic Systems, "How this session was built" cards, Save as routine, Exercise variety, Reset Your Numbers, Film Room grading level, the order of lights and grade in Film a lift, and the Terms tick on Skip in getting started.
- Screenshots in the guides (tools hub, locker, workout builder, log book) may show 1.5 screens.
