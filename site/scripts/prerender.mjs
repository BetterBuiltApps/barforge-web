// Bakes the rendered homepage into dist/index.html.
//
// Vite writes `<div id="root"></div>` plus a script tag: zero words for any
// crawler that does not execute JavaScript (Bing, most social unfurlers, the
// AI crawlers). So at build time the page is rendered once with React's server
// renderer (src/entry-server.jsx) and spliced into the shell. main.jsx then
// hydrates that markup instead of rebuilding it, which keeps the first paint
// as the real paint (see the note above the build call below).
//
// privacy/index.html and terms/index.html are untouched: those already come
// out of tools/legal/build.py as real static HTML, not React shells.

import { build } from 'vite';
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const outFile = resolve(root, 'dist/index.html');
const sitemapFile = resolve(root, 'dist/sitemap.xml');

// The homepage is the one sitemap entry that actually changes on every
// deploy. Stamping it here, on the built copy, means the source file never
// carries a hand-written date that goes stale the moment someone forgets it.
{
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = readFileSync(sitemapFile, 'utf8');
  const stamped = sitemap.replace(
    /(<loc>https:\/\/barforgeweightlifting\.com\/<\/loc>\s*)(?:<lastmod>[^<]*<\/lastmod>\s*)?/,
    `$1<lastmod>${today}</lastmod>\n    `
    );
  // The legal pages carry their own "Last updated" date (stamped by
  // tools/legal/build.py), so their lastmod is read from the built page
  // rather than restated by hand in public/sitemap.xml.
  let withLegal = stamped;
  for (const slug of ['privacy', 'terms']) {
    const html = readFileSync(resolve(root, `dist/${slug}/index.html`), 'utf8');
    const date = html.match(/Last updated (\d{4}-\d{2}-\d{2})/)?.[1];
    if (!date) continue;
    withLegal = withLegal.replace(
      new RegExp(`(<loc>https://barforgeweightlifting\\.com/${slug}/</loc>\\s*<lastmod>)[^<]*(</lastmod>)`),
      `$1${date}$2`
    );
  }
  writeFileSync(sitemapFile, withLegal);
}

// Render the home page with React's server renderer and splice it into the
// built shell. This used to be a browser snapshot (puppeteer, after a scroll
// walk), which captured the page AFTER effects and animations ran, so it could
// never match React's first render: main.jsx had to throw it away with
// createRoot and repaint, and that repaint was the home page LCP (D7,
// 2026-12-20). renderToString output is React's first render by construction,
// so main.jsx hydrates it in place.
const ssrOut = resolve(root, 'node_modules/.prerender-ssr');
const entry = resolve(root, 'src/entry-server.jsx');
await build({
  root,
  logLevel: 'warn',
  build: { ssr: entry, outDir: ssrOut, emptyOutDir: true },
  // vite.config.js lists every page as a rollup input; the SSR build wants only
  // the server entry, so replace (not merge) the input after the config loads.
  plugins: [{ name: 'prerender-ssr-input', config(c) { c.build.rollupOptions.input = entry; } }],
});
const { render } = await import(pathToFileURL(resolve(ssrOut, 'entry-server.js')).href + `?t=${Date.now()}`);
const app = render();

// Scroll reveals render their hidden state (opacity 0) until Motion runs. A
// visitor without JavaScript would get blank sections, so show everything.
const noscript = '<noscript><style>#root [style*="opacity:0"]{opacity:1!important;transform:none!important}</style></noscript>';

const shell = readFileSync(outFile, 'utf8');
if (!shell.includes('<div id="root"></div>')) throw new Error('prerender: no empty <div id="root"></div> in dist/index.html');
// First paint: the home page's stylesheet goes inline, and the script, which the
// prerendered page does not need in order to paint, is fetched at low priority.
const fast = shell
  .replace(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/g,
    (_, file) => `<style>${readFileSync(resolve(root, 'dist', file), 'utf8')}</style>`)
  .replace(/<(script type="module"|link rel="modulepreload")/g, '<$1 fetchpriority="low"');
writeFileSync(outFile, fast.replace('</head>', `${noscript}</head>`).replace('<div id="root"></div>', `<div id="root">${app}</div>`));
rmSync(ssrOut, { recursive: true, force: true });

const words = app.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').trim().split(/\s+/).length;
console.log(`prerender: rendered ${words} words into dist/index.html`);
