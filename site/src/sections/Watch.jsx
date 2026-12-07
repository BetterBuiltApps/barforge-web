import React from 'react';
import { siteWrap, SiteHead, StillShot } from './Chrome';
import { Reveal } from '../lib/Reveal';
import { VideoClip } from '../lib/VideoClip';
// The data file is picked at build time for the release being built (vite.config.js, alias @videos): videos.<release>.json,
// written by the video project's scripts/v2/web-export.mjs. A release that is not reached is not imported, so its titles,
// captions and paths are not in the shipped JavaScript.
import data from '@videos';
import { released } from '../lib/release';
import { still } from '../lib/stills';

/* Videos that show something a later release removed, keyed to that release. Until the video project re-renders them they
   leave the gallery once the flag reaches it. F3 shows the referee lights, which both apps dropped before 1.6 (iOS 93cce2f,
   2026-11-16). Delete an entry once its video is re-rendered. */
const RETIRED = { F3: '1.6' };
const shown = (id) => !(id in RETIRED) || !released(RETIRED[id]);

/* A gallery of short walkthroughs, one tab per area: the area's summary first,
   then the videos that go deeper. The data is generated (src/data/videos.<release>.json, written by the video project's
   scripts/v2/web-export.mjs) and already resolved for the release being built, so this section never announces a feature
   that has not shipped: later releases are staged behind the release flag, see RELEASING.md. Click to play, never
   autoplay (see lib/VideoClip.jsx). */

export function Watch() {
  const [active, setActive] = React.useState(data.tabs[0].key);
  const tabRefs = React.useRef({});
  const tab = data.tabs.find((t) => t.key === active) ?? data.tabs[0];
  const clips = tab.ids.filter(shown).map((id) => data.videos[id]).filter(Boolean);

  const onKeyDown = (e) => {
    const i = data.tabs.findIndex((t) => t.key === active);
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: data.tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const target = data.tabs[(next + data.tabs.length) % data.tabs.length];
    setActive(target.key);
    tabRefs.current[target.key]?.focus();
  };

  return (
    <section id="watch" style={{ padding: 'clamp(60px,7vw,110px) 0' }}>
      <div style={siteWrap}>
        <Reveal>
          <SiteHead
            title="See it in 45 seconds."
            body="Start with the overview. Then open any area. Short videos, with sound and captions."
          />
          <p className="watch-foot">
            Pro marks a feature that Pro unlocks. Barforge Weightlifting is free to download, with no account needed.{' '}
            {released('next') ? 'In the app, Explore lists every feature and opens its how-to guide. ' : ''}
            <a href="/help/">Step by step guides</a>
          </p>
        </Reveal>

        <div className="watch-tabs" role="tablist" aria-label="Areas of the app" onKeyDown={onKeyDown}>
          {data.tabs.map((t) => (
            <button
              key={t.key}
              ref={(el) => { tabRefs.current[t.key] = el; }}
              type="button"
              role="tab"
              id={`watch-tab-${t.key}`}
              aria-selected={t.key === active}
              aria-controls="watch-panel"
              tabIndex={t.key === active ? 0 : -1}
              className="watch-tab"
              onClick={() => setActive(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div id="watch-panel" role="tabpanel" aria-labelledby={`watch-tab-${tab.key}`}>
          <div className="watch-grid">
            {clips.map((c) => <VideoClip key={c.id} clip={c} />)}
          </div>
        </div>

        {/* Share the lift: the branded share clip, story 4 of the feature-value study (barforge
            docs/product/feature-value-2026-11.md). Plain speech, no feature name as a noun, and no speed graph
            (the app dropped it). */}
        {data.videos.F9 && (
          <Reveal>
            <div className="split watch-share" style={{ '--split-cols': 'minmax(0,1fr) minmax(0,1fr)', alignItems: 'start' }}>
              <SiteHead title="Post the lift with the trace on it." max={520}
                body={'Film a lift and share it with the bar path drawn right on it, in the same phase colours you see in the app. Pick the numbers that matter to you, story or square, and post it straight from your phone. Free.'} />
              <div className="shot-row">
                <VideoClip clip={data.videos.F9} />
                <StillShot s={still('F9', 2)} />
              </div>
            </div>
          </Reveal>
        )}

      </div>
    </section>
  );
}
