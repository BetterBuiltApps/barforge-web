# Barforge Weightlifting, marketing site

A single-page React 18 site on Vite 6, deployed to GitHub Pages at **barforgeweightlifting.com**.
It markets the Barforge Weightlifting app, whose iOS and Android source live in the sibling monorepo
(`../barforge`: shared code in `shared/ios` and `shared/android`, Weightlifting-only code in `weightlifting/`).

## What actually ships

**Only `site/` and `help/` are built.** `npm run build` in `site/` produces `site/dist`, and
`.github/workflows/deploy.yml` publishes that on push to `main`.

Everything else at the repo root is design-system source material that the build
never touches:

| Path | What it is |
|---|---|
| `tokens/` | **The** CSS token layer. `site/src/styles.css` `@import`s it. Live. |
| `components/` | 25 JSX specimens + `.d.ts` + `.prompt.md`. Not imported by the site. |
| `guidelines/` | 21 `*.card.html` spec cards. Documentation. |
| `ui_kits/marketing_site/` | The prototype ancestor of `site/src/sections/`. Superseded. |
| `ui_kits/ios_app/` | An HTML recreation of the iPhone app. **Read-only.** See below. |
| `help/` | The how-to guides (Starlight). **Also ships**, at `barforgeweightlifting.com/help/`. See below. |
| `_ds_bundle.js`, `_ds_manifest.json` | Generated dumps. Derived, not authored. |

Editing anything outside `site/` and `tokens/` expecting the site to change is
the most likely wasted hour in this repo.

## Design tokens: one copy, and it is not the source of truth

`tokens/*.css` is the only token copy in this repo. There used to be a
byte-identical duplicate at `site/src/tokens/` that nothing kept in sync; it was
deleted.

The real source of truth is the **iOS app**: `../barforge/shared/ios/App/Theme/Theme.swift`.
`tokens/colors.css` mirrors it, and each value carries a `/* BPColor.x */`
comment naming its Swift origin. Names deliberately differ in places
(`BPColor.background` is `--bg`, `phasePurple` is `--phase-transition`), so that
comment, not the variable name, is the mapping.

**Change order is fixed:** `Theme.swift` → `tokens/*.css`. Never the reverse.
`../barforge/shared/ios/Scripts/check-design-tokens.sh --report` verifies the two agree;
it runs as a `Stop` hook in the app repo and exits 0 here (this repo can't see
the Swift).

`.impeccable/design.json`, if present, is **derived** from `tokens/`. Do not
hand-edit it and expect it to win.

Because tokens live outside `site/`, `deploy.yml`'s `paths:` filter lists
`tokens/**` explicitly. Removing that line makes colour changes silently never
deploy.

## Load-bearing class names

`site/src/styles.css` is the only stylesheet. Base layout for most sections
lives in **inline `style={{…}}` objects** in the JSX, and the responsive
behaviour is media-query overrides keyed to these class names:

```
.split  .shot-row  .pricing-grid  .hero-pair
.site-nav-links  .site-nav-toggle
```

Drop, rename, or restructure one of these and **mobile breaks with no test
failing and no visual error on desktop.** After any layout edit, verify at
1280 / 980 / 640, the breakpoints are 980px and 640px.

## Hard design constraints

- **Dark only.** `#1A1A1A` background, single amber `#F5A623` accent. This is
  the brand and it matches the app exactly. There is no light theme and adding
  one is a product decision, not a polish pass.
- **Amber is an accent, not a fill.** Black label on amber; never amber text on
  amber (`--accent-fg` is `#000`).
- **Honest UI.** The app's rule applies to marketing copy too: don't claim a
  capability the app doesn't ship. `site/src/config.js` has `released` (App
  Store) and `android.released` (Google Play), which gate every store CTA;
  both are true now that both apps are live.
- **No Olympic marks** or IWF branding beyond descriptive body copy.
- Tap targets: 44px minimum, 56px (`--tap-target-chalky`) for anything a lifter
  hits with chalked hands.

## `ui_kits/ios_app/` is read-only

It is a downstream HTML recreation of 6 of the app's ~37 screens, generated
from the Swift. Its own README names the SwiftUI code as the source of truth.
It's useful for previewing a token change in a browser and nothing else. Do not
treat it as a design surface, changes made there have no path back to Swift and
no test to catch a bad port.

## Nothing public ahead of the app (strict rule, David, 2026-12-16)

Nothing the public can see may go live before the app version it belongs to is live in **both** stores. That covers this
site, the guides, the Privacy Policy and Terms, images, video, and anything else published outside the app.

- Content for an unreleased version is tagged `next`. Anything that cannot be tagged (legal text, page titles, file
  swaps) waits in a **draft PR labelled `hold`** until the release.
- `live-content.lock` is what is live. `tools/live-guard.mjs` fails the pull request check and the deploy if a build
  differs from it. **Never run `--update` to get a check to pass.** Only the release workflow, or David saying this
  exact change goes live now, updates it.
- Never merge a PR whose live content check is red.

## Releases: nothing unreleased goes live early

What the site and the guides say is controlled by one flag, `APP_RELEASE` (`tools/release.mjs`), which defaults to
`DEFAULT_RELEASE`, the version live in the App Store. Copy, guide text, videos and stills for a feature that is not in the
live app must be tagged **`next`** (`<!-- since next -->`, `since: "next"`, `released('next')`), never a guessed version
number. Nothing publishes by itself: once the version is live in **both** stores, the release workflow is run by hand
with that version, rewrites every `next` to it and deploys (`RELEASING.md`). `tools/release-guard.mjs` fails the deploy
if unreleased content is in the output.

## Page rules that are easy to break

- **One media size.** Every video and still is `--media-w` (240px, 9:16; `site/src/lib/media.js`). Components take no width of their own,
  and groups align to the top, so any two that sit together share a size and a top edge. Do not give one its own width.
- **Apple badges.** The App Store badge is Apple's artwork, unmodified, at least 40px with 1/4 clear space, and linked to the live listing.
  It appears once per layout: the hero and Pricing only (repeated asks use `DownloadButton`). Use the black badge whenever another
  platform's badge sits beside it (`/get`); the white one only alone on a dark background. The Works with Apple Health badge is
  hero-only, smaller than the App Store badge, never below 30px, with Health text beside it and never the bare Apple logo. The footer
  credits every Apple mark shown. Check Apple's current guidelines before changing any of this.

## Growth data

Before changing copy, layout or calls to action to win installs, read `BRIEF.md` in the growth hub and log the proposal in
its `decisions.jsonl`. Where the hub lives and its rules: `../barforge/scripts/monitoring/README.md`.

## Writing conventions

**No em dashes or en dashes.** Not in copy, not in comments, not in commit
messages, not in docs. Use a comma, a colon, a full stop, or parentheses; use a
plain hyphen for ranges (`2021-2024`, `400-900`). This is a standing preference,
and a sweep has already removed every one from the repo, so a new one stands out
as an import rather than a style choice.

Note for anyone editing an SVG: a doubled hyphen is illegal inside an XML
comment, so avoid writing flag names like `--export-type` there.

## The logo comes from the brand package

`site/public/assets/logo.svg` (the full wordmark) is the approved file from the brand package
(`brand/barforge/logo/full/svg/barforge-weightlifting-color-on-dark.svg` in the asset library), with its embedded
Content Credentials metadata stripped (artwork untouched). `mark.svg`, `favicon.ico`, `apple-touch-icon.png` and
`assets/icon-192.png` / `icon-512.png` are the app icon (charcoal B on amber, source in the monorepo at
`weightlifting/branding/app-icon/`). `og.svg` / `og.png` is the wordmark centred on charcoal. Never redraw,
retype or recolor the wordmark. `tools/wordmark/` generated the old flask logo and is obsolete.

## The how-to guides (`help/`)

A separate Astro/Starlight build. `deploy.yml` builds it after the site and copies
`help/dist` into `site/dist/help`, so `base: '/help'` in `help/astro.config.mjs`
must match. Articles are Markdown with schema-checked frontmatter (`covers`,
`verified_for`); the app repo's `Scripts/help-drift-check.sh` and `/update-help`
read them to keep the guides current, so keep those keys honest. Never rename an
article slug: the apps link to them. Same writing rules as everywhere (no dashes,
only what a Release build ships, Pro marked). Its dark theme in
`help/src/styles/custom.css` mirrors `tokens/`; change `tokens/` first.
`impeccable detect` does not scan `help/`. See `help/README.md`.

## Regenerating the page images

The home page no longer uses app screenshots. Every image of the app is a **still from a walkthrough video** (a headline above a
phone), made by the video project (`../barforge/videos`, `scripts/v2/web-export.mjs`) and read through `site/src/lib/stills.js`
and `StillShot` in `Chrome.jsx`. To change one: re-render the video in the video project, run `node scripts/v2/web-export.mjs`
there, review the new `site/src/data/stills.<release>.json` and `site/public/assets/stills/`, and commit. The old PNGs in
`site/public/assets/screens/` are unreferenced; delete them when you are sure nothing needs them. Alt text lives in the data
file and describes what is in the still, so re-read it after a redesign.

## The free calculators (`/calculators/`)

Static pages, not React: `site/scripts/calculators/build.mjs` writes `site/calculators/**/index.html` (committed, and
rewritten by `npm run build`), with the copy for every page in that one file. The math is `site/src/calculators/math.js`,
mirrored from the app (`../barforge/shared/ios/Core/Sources/BarforgeCore`: SinclairData, OneRepMax, Plates, PlateSolver,
RatioCatalog, RobiCalculator, WorldRecordsData, PrilepinTable, MeetFormat openers, RampLadder, iwf_weight_classes.json); change the app first, then math.js.
Robi's exponent (log2(10)) is confirmed against the IWF calculator (robi.json `sourceConfirmed: true`); the Prilepin rows are the app's own
calibration, so that page says so; refresh `ROBI_CLASSES` when the app's world records change. A masters (Meltzer-Faber)
calculator is deliberately not built: no verifiable official table, and none for women. `render.js` draws a result both into the built HTML (so crawlers and
no-JavaScript visitors get a real answer) and live in the browser (`main.js`). `npm run test:calculators --prefix site`
checks the math against the app's own test values and fails if the committed pages are stale. The generator also
writes the calculator entries in `site/public/sitemap.xml` (between the `calculators:start` and `calculators:end`
markers), so a new calculator is in the sitemap automatically; bump a page's `updated` date when its content changes. Every calculator can be shared: "Share this calculator" (Web Share) and "Copy link" share the page's own clean URL, never the
visitor's numbers. Each page has its own 1200x630 share card, `site/public/assets/og/calc-<slug>.png`, drawn by
`node site/scripts/calculators/og.mjs` from the generated pages; rerun and commit it after changing a calculator's name or
one-line description. Download buttons go to
`/get/?src=calc-<slug>`, which passes the source to Google Play as the install referrer.

## Commands

```bash
npm run dev --prefix site      # localhost:5173
npm run build --prefix site    # -> site/dist
```

## What gates a deploy

`.github/workflows/deploy.yml` runs `impeccable detect site/src` as a `quality`
job that `build` depends on, so a design regression stops the deploy rather than
shipping. It is scoped to `site/src` deliberately: `components/`, `guidelines/`,
`ui_kits/` and `_ds_bundle.js` are not in the Vite build. The version is pinned,
because an unpinned detector means a new rule in a future release can fail a
deploy of a commit that changed nothing.

**`_adherence.oxlintrc.json` does not run, and cannot.** It was never wired to
anything, and three things stop it now:

1. It does not parse. oxlint rejects its `x-omelette` key.
2. Its substance is one `no-restricted-syntax` rule, which oxlint does not
   implement at all.
3. Most of its rules validate props of `<Badge>`, `<StatCard>`, `<ToolTile>`
   and friends, components that live in `components/` and `ui_kits/` and are
   not in the shipped build. They could never fire against `site/src`.

What it was really guarding, raw hex and raw px in `site/src`, is now down to
seven hex literals, and every one is deliberate: two scrollbar thumbs, two
`#000` inside `-webkit-mask` gradients where the colour is meaningless, a
literal black phone bezel, and white text on the make and miss buttons. No
brand colour is drifting from `tokens/`. Do not treat the file as a gate, and
do not "fix" `site/src` to satisfy it.

## Finishing work

A draft PR means unfinished and is left alone. When the work is committed, pushed, builds and nothing is missing, run
`gh pr ready`: the `/integrate` pass then merges it without asking, and **merging to `main` publishes the live site**.
So add the label `hold` to anything that must wait (for an app release, for David's look). Name your chat in the PR body
(`Chat: <title>`). Never push straight to `main`.
