// Prints what the auto-release should do, as GitHub Actions outputs (or plain lines locally):
//   live=<version on the App Store>  current=<DEFAULT_RELEASE>  promote=<true|false>
// The App Store's public lookup needs no key. Barforge Weightlifting's bundle ID is frozen (barforge
// shared/contracts/identifiers.json), so it is safe to keep here. LIVE_VERSION overrides the lookup (manual runs, tests).
import { appendFileSync } from 'node:fs';
import { DEFAULT_RELEASE, compareVersions } from './release.mjs';
import { readHold } from './release-hold.mjs';

// The release hold (release-hold.json) switches promotion off completely: report promote=false and exit cleanly.
const hold = readHold();
if (hold.hold) {
  const heldOut = `live=held\ncurrent=${DEFAULT_RELEASE}\npromote=false\nheld=true\n`;
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, heldOut);
  process.stdout.write(heldOut);
  console.error(`live-version: release hold is on, no lookup and no promotion. ${hold.reason}`);
  process.exit(0);
}

const BUNDLE_ID = 'com.betterbuiltapps.LiftingLab';

let live = (process.env.LIVE_VERSION ?? '').trim();
if (!live) {
  const res = await fetch(`https://itunes.apple.com/lookup?bundleId=${BUNDLE_ID}&country=us&t=${Date.now()}`);
  if (!res.ok) throw new Error(`App Store lookup failed: HTTP ${res.status}`);
  const body = await res.json();
  live = String(body.results?.[0]?.version ?? '').trim();
  if (!live) throw new Error('App Store lookup returned no version');
}
if (!/^\d+(\.\d+)*$/.test(live)) throw new Error(`unexpected version "${live}"`);

const promote = compareVersions(live, DEFAULT_RELEASE) > 0;
const out = `live=${live}\ncurrent=${DEFAULT_RELEASE}\npromote=${promote}\n`;
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, out);
process.stdout.write(out);
