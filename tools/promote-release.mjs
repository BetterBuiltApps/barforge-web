// Turns the content waiting for the next app release ("next") into a real release. Run by
// .github/workflows/auto-release.yml once the version is live in both stores; by hand only to repair a release.
//
// Usage: node tools/promote-release.mjs <version>        e.g. node tools/promote-release.mjs 2.0
//
// It rewrites, for <version>:
//   - every since/until marker, `since: "next"` and `verified_for: "next"` frontmatter in help/src and site/src
//   - every released('next') in site/src
//   - "since": "next" in site/src/data/*.json
//   - site/src/data/<name>.next.json        -> <name>.<version>.json
//   - site/release/next/, help/release/next/ -> release/<version>/ (merged into an existing folder)
//   - tools/release.mjs: <version> goes into RELEASES before NEXT, and becomes DEFAULT_RELEASE
// and prints what it changed. It refuses a version that is not newer than DEFAULT_RELEASE.
import { cpSync, existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { DEFAULT_RELEASE, NEXT, compareVersions } from './release.mjs';
import { readHold } from './release-hold.mjs';

const hold = readHold();
if (hold.hold) {
  console.error(`promote-release: REFUSED, the release hold is on.\n  ${hold.reason}\n  Lift it first (RELEASING.md, "Release hold").`);
  process.exit(4);
}

const version = (process.argv[2] ?? '').trim();
if (!/^\d+(\.\d+)*$/.test(version)) {
  console.error('usage: node tools/promote-release.mjs <version>   (for example 1.7 or 2.0)');
  process.exit(2);
}
if (compareVersions(version, DEFAULT_RELEASE) <= 0) {
  console.error(`promote-release: ${version} is not newer than DEFAULT_RELEASE ${DEFAULT_RELEASE}; nothing to do`);
  process.exit(3);
}

const root = resolve(import.meta.dirname, '..');
const changed = [];
const walk = (dir) => (existsSync(dir)
  ? readdirSync(dir).flatMap((n) => {
    if (n === 'node_modules' || n === 'dist' || n === '.astro') return [];
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  })
  : []);

// 1. Tags in text files.
const rules = [
  [/(<!--\s*(?:since|until)\s+)next(\s*-->)/g, `$1${version}$2`],
  [/^(since:\s*["']?)next(["']?\s*)$/gm, `$1${version}$2`],
  [/^(verified_for:\s*["']?)next(["']?\s*)$/gm, `$1${version}$2`],
  [/released\((["'])next\1\)/g, `released('${version}')`],
  [/("since"\s*:\s*")next(")/g, `$1${version}$2`],
];
for (const f of [...walk(join(root, 'help/src')), ...walk(join(root, 'site/src'))].filter((p) => /\.(mdx?|jsx?|tsx?|mjs|json|astro)$/.test(p))) {
  const before = readFileSync(f, 'utf8');
  const after = rules.reduce((s, [re, to]) => s.replace(re, to), before);
  if (after !== before) { writeFileSync(f, after); changed.push(relative(root, f)); }
}

// 2. Data files named for the next release.
const data = join(root, 'site/src/data');
for (const f of existsSync(data) ? readdirSync(data) : []) {
  const m = f.match(/^(.+)\.next\.json$/);
  if (!m) continue;
  const to = join(data, `${m[1]}.${version}.json`);
  if (existsSync(to)) throw new Error(`${relative(root, to)} already exists; merge it with ${f} by hand`);
  renameSync(join(data, f), to);
  changed.push(`site/src/data/${f} -> ${m[1]}.${version}.json`);
}

// 3. Staged files.
for (const project of ['site', 'help']) {
  const from = join(root, project, 'release', NEXT);
  if (!existsSync(from)) continue;
  const to = join(root, project, 'release', version);
  if (existsSync(to)) { cpSync(from, to, { recursive: true }); rmSync(from, { recursive: true }); }
  else renameSync(from, to);
  changed.push(`${project}/release/${NEXT}/ -> ${project}/release/${version}/`);
}

// 4. The flag.
const flag = join(root, 'tools/release.mjs');
let src = readFileSync(flag, 'utf8');
src = src.replace(/export const RELEASES = \[([^\]]*)\];/, (all, list) => {
  const items = list.split(',').map((x) => x.trim()).filter(Boolean).filter((x) => x !== 'NEXT');
  if (!items.includes(`'${version}'`)) items.push(`'${version}'`);
  return `export const RELEASES = [${[...items, 'NEXT'].join(', ')}];`;
});
src = src.replace(/export const DEFAULT_RELEASE = '[^']*';/, `export const DEFAULT_RELEASE = '${version}';`);
writeFileSync(flag, src);
changed.push(`tools/release.mjs: RELEASES gains ${version}, DEFAULT_RELEASE ${DEFAULT_RELEASE} -> ${version}`);

console.log(`promote-release: "${NEXT}" is now ${version}\n  ${changed.join('\n  ')}`);
