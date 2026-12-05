// Copies staged files into the build output once the release flag (tools/release.mjs) reaches their version.
// Usage (from site/ or help/, after the main build): node ../tools/release-assets.mjs .
//
// <project>/release/<version>/ mirrors the root of <project>/dist. For every version at or below APP_RELEASE its files
// are copied into dist. While the flag is lower, they are not in the build at all, so nothing is reachable by URL.
import { appendFileSync, cpSync, existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { released } from './release.mjs';

const project = resolve(process.argv[2] ?? '.');
const releaseDir = join(project, 'release');
const dist = join(project, 'dist');
if (!existsSync(releaseDir)) process.exit(0);
if (!existsSync(dist)) throw new Error(`${dist} does not exist: run the build first`);
for (const v of readdirSync(releaseDir).filter((n) => statSync(join(releaseDir, n)).isDirectory())) {
  if (!released(v)) { console.log(`release-assets: ${v} not released, staged files left out`); continue; }
  // Static files that cannot be gated whole (llms.txt, sitemap.xml) get their next-release lines from `<name>.append` files:
  // appended to the built file (before </urlset> for XML) and never copied. Without the release they are simply absent.
  cpSync(join(releaseDir, v), dist, { recursive: true, filter: (src) => !src.endsWith('.append') });
  const appends = (dir, rel = '') => readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? appends(p, join(rel, n)) : n.endsWith('.append') ? [join(rel, n)] : [];
  });
  for (const rel of appends(join(releaseDir, v))) {
    const target = join(dist, rel.replace(/\.append$/, ''));
    if (!existsSync(target)) { console.log(`release-assets: ${rel} has nothing to append to, skipped`); continue; }
    const extra = readFileSync(join(releaseDir, v, rel), 'utf8');
    if (target.endsWith('.xml')) writeFileSync(target, readFileSync(target, 'utf8').replace('</urlset>', `${extra.trimEnd()}\n</urlset>`));
    else appendFileSync(target, `\n${extra.trimEnd()}\n`);
  }
  console.log(`release-assets: copied ${v} files into ${dist}`);
}
