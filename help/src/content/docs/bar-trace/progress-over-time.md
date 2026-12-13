---
title: See your progress over time
description: Check whether a lift is getting better against your own earlier clips, and read the trend on the Bar Trace tab.
covers:
  - shared/ios/App/Features/BarPath/BarTraceProgressCard.swift
  - shared/ios/App/Features/BarPath/BarPathTrendCard.swift
  - shared/ios/App/Features/BarPath/BarPathNumbersSection.swift
  - shared/ios/App/Features/BarPath/BarPathHomeView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/ProgressComparison.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/MetricBaseline.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/player/PlayerCards.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/ui/BarPathTrendCard.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/ProgressReader.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/barpath/ProgressComparison.kt
verified_for: "1.8"
since: "1.8"
---

Bar Trace follows your grade and bar path across your own clips in two places, and both are free.

## This lift against your last ones

1. Open the **Bar Trace** tab and tap a lift.
2. Scroll to **Breakdown**. At the top, a line such as **Vs your last 3 snatch lifts** compares this clip with your earlier ones.

You see up to three measures: turnover time (for snatches and cleans), peak speed and bar drift. Each reads like **0.30 s, was 0.38 s: faster**, with a marker for better, worse or about the same. Once you have three earlier lifts, a small trend line shows where the last few went.

The comparison only uses clips of the same lift at a similar weight, within 10% of this one, and the five most recent. So the lift needs a tag and a weight. When there is nothing to compare with, one line says why:

- The clip is not tagged with its lift and weight.
- The tracking on this clip was too rough to trust.
- It is your first lift at this weight. Film it again at a similar weight and the line appears.

## The trend on the Bar Trace tab

<!-- until next -->

With two or more analyses, the list on the **Bar Trace** tab ends with **Bar Speed & Path Quality**.

1. Use the menu at the top right of the card to pick one lift, **Untagged** or **All lifts**.
2. **Peak speed** (m/s) and **Path score** (0 to 100) each get a chart once the lift has two clips with that number.

Peak speed depends on the weight on the bar, so read it with that in mind. The path score does not: a straighter, smoother path scores higher at any weight. Clips where the tracker lost the bar are left out, and the card says how many.

<!-- /until -->

<!-- since next -->

With two or more analyses, the list on the **Bar Trace** tab ends with **Path Quality**.

1. Use the menu at the top right of the card to pick one lift, **Untagged** or **All lifts**.
2. **Path score** (0 to 100) gets a chart once the lift has two clips with a score.

Weight on the bar does not matter here: a straighter, smoother path scores higher at any weight. Clips where the tracker lost the bar are left out, and the card says how many.

The table under the chart shows your latest 8 clips. Tap **Show all** for the rest.

<!-- /since -->

For two clips side by side, see [Compare two lifts](/help/bar-trace/compare/).

:::note[Android]
Android has the same Vs your last line and the same trend card.
:::
