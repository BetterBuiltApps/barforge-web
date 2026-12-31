---
title: Compare two lifts
description: Play two clips of the same lift side by side, see their bar paths on one chart and read what changed between them.
covers:
  - shared/ios/App/Features/BarPath/BarPathCompareView.swift
  - shared/ios/App/Features/BarPath/BarPathHomeView.swift
  - shared/ios/App/Features/BarPath/BarPathNumbersSection.swift
  - shared/ios/App/Features/BarPath/BarPathPlayerView.swift
  - shared/ios/App/Features/BarPath/ConsistencyCard.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/compare/BarPathCompareScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/compare/CompareGate.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/ui/BarTraceHomeScreen.kt
verified_for: "1.8"
since: "1.8"
---

Compare puts two of your analysed clips of one lift next to each other, so you can see whether last month's snatch and today's really differ. It is a **Pro** feature.

## Open it

1. Open the **Bar Trace** tab. **Compare** appears at the top right once you have two analyses.
2. Pick two clips of the same lift. After the first pick, only clips of that lift are listed, and a third pick replaces the oldest. Archived clips are not offered.
3. Tap **Compare**.

You can also start from one clip: on its result screen, under **Breakdown**, tap **Compare** (Pro, and only when you have another clip of that lift). That clip is already picked.

Without Pro, **Compare** opens the Pro offer instead.

## Read it

- **Before and Now:** the older clip is **Before** (blue) and the newer is **Now**. Both play together, lined up at liftoff. Use the buttons under them to play, pause, or restart both.
- **Paths overlaid:** both bar paths on one chart, drawn to the same scale from a shared start.
- **Then vs. now:** peak speed, mean pull speed, horizontal drift, bar height and path score, each as Before, then Now, with the change. A tick marks a real improvement. A change smaller than the measuring noise is not judged.
- **Rep consistency:** how alike the bar paths were, shown when your two clips come from one workout with at least three filmed reps at that weight. See [Rep consistency](/help/bar-trace/film-a-lift/#rep-consistency-pro).

The speeds are per clip (the fastest point, and the average over the pull), not rep by rep.

## When the numbers are not judged

- **Different weights:** bar speed falls as the load rises, so it is shown but not called better or worse.
- **Poor tracking:** if the tracker lost the bar for much of either clip, the figures stay but the differences are hidden.
- **Different lifts:** a note says the numbers are not a fair match. Tag your clips so the picker can keep lifts apart.

For a trend over many clips instead of two, see [Progress over time](/help/bar-trace/progress-over-time/).

:::note[Android]
Android has the same picker, Before and Now players, overlaid paths and Then vs. now rows.
:::
