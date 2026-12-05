import { readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { APP_RELEASE, compareVersions, released } from '../tools/release.mjs';

// Data files for the release being built: the newest src/data/<name>.<release>.json that is not above APP_RELEASE.
// videos.* feeds the gallery (@videos), stills.* feeds the page sections (@stills). Both are written by the video project's
// scripts/v2/web-export.mjs, so a release that is not reached is not imported and its paths are not in the shipped JavaScript.
// The free calculator pages, one static index.html each, written by
// scripts/calculators/build.mjs (which `npm run build` runs first).
const calculatorPages = () => {
  const dir = resolve(__dirname, 'calculators');
  if (!existsSync(dir)) return {};
  const pages = { calculators: resolve(dir, 'index.html') };
  for (const slug of readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)) {
    pages[`calculators-${slug}`] = resolve(dir, slug, 'index.html');
  }
  return pages;
};

const dataFile = (name) => {
  const v = readdirSync(resolve(__dirname, 'src/data'))
    .map((f) => f.match(new RegExp(`^${name}\\.(\\d+(?:\\.\\d+)*|next)\\.json$`)))
    .filter((m) => m && released(m[1]))
    .map((m) => m[1])
    .sort(compareVersions)
    .pop();
  if (!v) throw new Error(`no src/data/${name}.<release>.json for APP_RELEASE ${APP_RELEASE}`);
  return resolve(__dirname, `src/data/${name}.${v}.json`);
};

// Release gating that survives into the shipped JavaScript. `released('next')` in src/ is replaced with a literal true or false for
// the release being built, so the minifier drops the unreleased branch and its copy is not in the bundle (a runtime check would
// ship the text and only hide it). Only calls with a literal version are replaced; src/lib/release.js is left alone.
const foldReleased = () => ({
  name: 'fold-released',
  enforce: 'pre',
  transform(code, id) {
    if (!/\/src\/.*\.(jsx?|tsx?)$/.test(id) || id.endsWith('/lib/release.js')) return null;
    if (!/\breleased\(\s*(['"])[\w.]+\1\s*\)/.test(code)) return null;
    return { code: code.replace(/\breleased\(\s*(['"])([\w.]+)\1\s*\)/g, (_, _q, v) => String(released(v))), map: null };
  },
});

// Served at the custom domain barforgeweightlifting.com (see public/CNAME), so assets
// resolve from the root. Switch back to '/barforge-web/' if the
// custom domain is ever removed and this falls back to the github.io URL.
export default defineConfig({
  base: '/',
  plugins: [foldReleased(), react()],
  // Release flag (tools/release.mjs), read by src/lib/release.js.
  define: { __APP_RELEASE__: JSON.stringify(APP_RELEASE) },
  resolve: { alias: { '@videos': dataFile('videos'), '@stills': dataFile('stills') } },
  build: {
    rollupOptions: {
      // Multi-page, not client-side routing. GitHub Pages serves static files
      // and has no rewrite rule, so an SPA route only survives a deep link via
      // the 404.html redirect hack, which costs a visible reload and breaks
      // the link a lawyer or an App Store reviewer follows. These build to
      // /privacy/ and /terms/ as real files that resolve on first request.
      //
      // privacy and terms are generated: tools/legal/build.py, from legal/*.md.
      // get is the device-detecting smart link (get.js): one URL for every
      // video description and QR code that never needs editing when a store
      // listing changes or the Android app ships.
      input: {
        main: resolve(__dirname, 'index.html'),
        privacy: resolve(__dirname, 'privacy/index.html'),
        terms: resolve(__dirname, 'terms/index.html'),
        get: resolve(__dirname, 'get/index.html'),
        'bar-path-app': resolve(__dirname, 'bar-path-app/index.html'),
        ...calculatorPages(),
      },
    },
  },
});
