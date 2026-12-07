// The release hold. While release-hold.json exists with "hold": true, nothing tagged "next" may be promoted or published:
//   - tools/promote-release.mjs refuses to run
//   - tools/live-version.mjs reports promote=false, so the hourly auto-release exits cleanly without committing
//   - tools/release-guard.mjs fails the deploy if the build is for a release above DEFAULT_RELEASE, or if a static file
//     (sitemap.xml, llms.txt) names a page that only exists from the next release
// To lift it, see RELEASING.md, "Release hold".
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

export const HOLD_FILE = join(resolve(import.meta.dirname, '..'), 'release-hold.json');

/** Returns { hold: true, reason } while the hold file is present and on, else { hold: false }. */
export const readHold = () => {
  if (!existsSync(HOLD_FILE)) return { hold: false };
  let data;
  try { data = JSON.parse(readFileSync(HOLD_FILE, 'utf8')); } catch (e) {
    // A broken hold file must hold, never release.
    return { hold: true, reason: `release-hold.json is not valid JSON (${e.message}); treated as a hold` };
  }
  return data.hold === true ? { hold: true, reason: String(data.reason ?? 'no reason given') } : { hold: false };
};
