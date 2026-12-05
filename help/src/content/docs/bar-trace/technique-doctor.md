---
title: Technique Doctor from your Bar Trace clips
description: See which snatch or clean and jerk fault your filmed lifts keep showing, starting from a Bar Trace result.
covers:
  - weightlifting/ios/App/Features/Train/Coaching/TechniqueDoctorView.swift
  - shared/ios/App/Features/BarPath/BarPathPlayerView.swift
  - shared/ios/App/Features/BarPath/TechniqueFindingsCard.swift
  - shared/ios/App/Features/Train/Dashboard/DashboardView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Coaching/TechniqueReview.swift
  - weightlifting/android/flavor/main/java/com/betterbuiltapps/liftinglab/features/train/coaching/TechniqueDoctorScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/player/TechniqueFindingsCard.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/TrainDashboardScreen.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/coaching/TechniqueReview.kt
verified_for: "next"
since: "next"
---

One Bar Trace result shows the faults of one rep. Technique Doctor reads many of your filmed lifts at once and tells you which fault keeps coming back. This page is how to get there from Bar Trace. For everything the screen does, see [Fix snatch and clean & jerk faults](/help/train/technique-doctor/).

## Open it from a clip

1. Open the **Bar Trace** tab and tap a lift.
2. Under **What the trace says**, tap **Seen this before? See your patterns**.
3. Tap Back to return to the clip.

You can also open it from the **Technique** shortcut (the stethoscope) on the **Train** tab.

## What it reads

Technique Doctor ranks faults by how often they show up across your filmed lifts, and counts misses you tagged even when you did not film them. Faults that need a side-on view of your body are skipped for clips where the app could not tell which way you faced. Film side-on with your whole body in frame, as in [Where to put the phone](/help/bar-trace/filming/).

## Free and Pro

The diagnosis is free. The window is not:

- **Free:** your last 5 filmed lifts.
- **Pro:** your last 20.

Once you have filmed more than 5 lifts, a line under the list says it is reviewing your last 5 and what Pro reads instead.

Technique Doctor is part of Barforge Weightlifting. It is not in Barforge Powerlifting.

:::note[Android]
Android has the same link under **What the trace says**, the same Technique shortcut and the same 5 and 20 lift windows.
:::
