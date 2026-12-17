// The live content lock: nothing the public can see changes on a deploy unless somebody said it goes live.
//
// live-content.lock holds what the current build publishes: the words on every page (with image names, alt text and
// link targets) and a hash of every image, video and document. deploy.yml compares the build with it and refuses to
// publish on any difference, so an untagged edit for an unreleased app version cannot reach the site.
//
//   node tools/live-guard.mjs                               check site/dist against the lock
//   node tools/live-guard.mjs --update --reason "<why>"     accept the build as what goes live now
//
// --update is only for an app release (auto-release.yml runs it) or a change David has approved to go live now.
// Anything for an unreleased version is tagged `next` instead, which leaves this file unchanged.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const out = join(root, 'site/dist');
const lock = join(root, 'live-content.lock');

const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

// Built bundles (_astro, hashed js and css) and search indexes differ between machines; the pages that use them are
// covered by their words and image names.
const skip = (rel) => /(^|\/)(_astro|pagefind)\//.test(rel) || /\.(js|css|map|xml)$/.test(rel) || /(^|\/)\.DS_Store$/.test(rel);
const unhash = (s) => s.replace(/-[A-Za-z0-9_-]{8}(?=\.[a-z0-9]+$)/, '');

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ');

function words(html) {
  const s = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<meta\b[^>]*\b(?:name|property)="(?:description|og:title|og:description)"[^>]*\bcontent="([^"]*)"[^>]*>/gi, '\n[meta] $1\n')
    .replace(/<img\b[^>]*>/gi, (tag) => `\n[image] ${unhash((tag.match(/\ssrc="([^"]*)"/) ?? [, ''])[1].split('/').pop().split('?')[0])} ${(tag.match(/\salt="([^"]*)"/) ?? [, ''])[1]}\n`)
    .replace(/<a\b[^>]*\shref="(https?:\/\/[^"]*|mailto:[^"]*)"[^>]*>/gi, '\n[link] $1\n')
    .replace(/<\/?(p|li|h[1-6]|tr|div|section|title|br|td|th|ul|ol|header|footer|nav|main|button|a)\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, '');
  return decode(s).split('\n').map((l) => l.replace(/\s+/g, ' ').trim().replace(/© ?20\d\d/g, '©')).filter(Boolean);
}

function snapshot() {
  if (!existsSync(join(out, 'index.html'))) throw new Error('site/dist is not built (build site and help, then copy help/dist to site/dist/help)');
  const files = walk(out).map((p) => [relative(out, p).split('\\').join('/'), p]).filter(([rel]) => !skip(rel)).sort(([a], [b]) => (a < b ? -1 : 1));
  const lines = [];
  for (const [rel, p] of files) {
    if (rel.endsWith('.html')) lines.push(`== ${rel}`, ...words(readFileSync(p, 'utf8')).map((l) => `  ${l}`));
    else lines.push(`== ${unhash(rel)} ${createHash('sha256').update(readFileSync(p)).digest('hex').slice(0, 16)}`);
  }
  return `${lines.join('\n')}\n`;
}

const args = process.argv.slice(2);
const body = (s) => s.split('\n').filter((l) => !l.startsWith('#')).join('\n');
const now = snapshot();

if (args.includes('--update')) {
  const reason = args[args.indexOf('--reason') + 1];
  if (!args.includes('--reason') || !reason || reason.startsWith('--')) {
    console.error('live-guard: --update needs --reason "<the release, or David\'s approval to publish now>"');
    process.exit(2);
  }
  writeFileSync(lock, `# What the public site shows. Changes only with an app release or David's approval (tools/live-guard.mjs).\n# Last change: ${reason}\n${now}`);
  console.log('live-guard: lock updated');
} else {
  const was = existsSync(lock) ? body(readFileSync(lock, 'utf8')) : '';
  if (was === now) console.log('live-guard: the build matches what is live');
  else {
    const a = was.split('\n'); const b = now.split('\n');
    const count = (l) => l.reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map());
    const diff = (from, other, mark) => { const c = count(other); return from.filter((x) => { const n = c.get(x) ?? 0; c.set(x, n - 1); return n <= 0; }).map((x) => `${mark} ${x.trim()}`); };
    console.error('live-guard: this build would change what the public sees. Tag unreleased content `next`, or, only with David\'s approval or at a release, run tools/live-guard.mjs --update.');
    console.error([...new Set([...diff(a, b, '-'), ...diff(b, a, '+')])].slice(0, 60).join('\n') || '(lines reordered)');
    process.exit(1);
  }
}
