// Draws one 1200x630 share card per calculator page (and the hub), the picture
// that shows when a page is shared in a message, a post or a chat. Names and
// one-line descriptions are read from the generated pages, so a card always
// says what its page says.
//
//   node scripts/calculators/og.mjs        write site/public/assets/og/calc-<slug>.png
//
// Run after the page copy changes, then commit the images. Not part of `build`:
// it needs Chrome, and the images are committed like the app stills.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer');
const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, '../..');
const hub = readFileSync(resolve(site, 'calculators/index.html'), 'utf8');
const logo = `data:image/svg+xml;base64,${readFileSync(resolve(site, 'public/assets/logo.svg')).toString('base64')}`;
const unesc = (t) => t.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const cards = [{ slug: 'hub', name: 'Free weightlifting calculators', line: 'Sinclair, Robi, 1RM, plates, attempts, warm-ups and more' }];
for (const m of hub.matchAll(/<a class="link-card" href="\/calculators\/([^/]+)\/"><strong>([^<]+)<\/strong><span>([^<]+)<\/span><\/a>/g)) {
  if (!cards.some((c) => c.slug === m[1])) cards.push({ slug: m[1], name: unesc(m[2]), line: unesc(m[3]) });
}

const html = (c) => `<!doctype html><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#1A1A1A;color:#fff;font-family:-apple-system,"SF Pro Display","Helvetica Neue",Arial,sans-serif;position:relative;overflow:hidden}
.bar{position:absolute;left:0;top:0;bottom:0;width:18px;background:#F5A623}
.wrap{position:absolute;inset:0;padding:64px 80px 64px 98px;display:flex;flex-direction:column}
img{height:54px;width:auto;align-self:flex-start}
.tag{margin-top:auto;font-size:26px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#F5A623}
h1{margin-top:18px;font-size:${c.name.length > 34 ? 68 : 80}px;line-height:1.05;font-weight:800;letter-spacing:-.01em;max-width:1000px}
p{margin-top:22px;font-size:34px;line-height:1.3;color:rgba(255,255,255,.62);max-width:980px}
.foot{margin-top:40px;font-size:28px;font-weight:600;color:#F5A623}
</style><div class="bar"></div><div class="wrap"><img src="${logo}" alt=""><div class="tag">Free calculator</div><h1>${c.name.replace(/&/g, '&amp;')}</h1><p>${c.line.replace(/&/g, '&amp;')}</p><div class="foot">barforgeweightlifting.com/calculators</div></div>`;

mkdirSync(resolve(site, 'public/assets/og'), { recursive: true });
const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
for (const c of cards) {
  await page.setContent(html(c), { waitUntil: 'load' });
  writeFileSync(resolve(site, `public/assets/og/calc-${c.slug}.png`), await page.screenshot({ type: 'png' }));
}
await browser.close();
console.log(`wrote ${cards.length} share cards`);
