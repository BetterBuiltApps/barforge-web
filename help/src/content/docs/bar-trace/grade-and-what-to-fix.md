---
title: Your grade and the one thing to fix
description: Read the letter grade on a Bar Trace result, see the fault to work on first, and learn how many analyses are free each month.
covers:
  - shared/ios/App/Features/BarPath/ScoreRingCard.swift
  - shared/ios/App/Features/BarPath/TechniqueFindingsCard.swift
  - shared/ios/App/Features/BarPath/AnalysisAllowanceGate.swift
  - shared/ios/App/Features/BarPath/BarPathHomeView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/BarPathScore.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/GradingStandard.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/AnalysisAllowance.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/player/PlayerCards.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/player/TechniqueFindingsCard.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/ui/BarTraceHomeScreen.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/barpath/BarPathScore.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/barpath/AnalysisAllowance.kt
verified_for: "next"
since: "next"
---

Every analysed lift gets a letter grade and, under it, the one fault worth fixing first. This page explains both. To film and analyse a clip, see [Film a lift](/help/bar-trace/film-a-lift/).

## Find them

1. Open the **Bar Trace** tab.
2. Tap a lift in your list.
3. The grade card sits under the video. **What the trace says** sits under the grade.

## Read the grade

The grade is a score out of 100 shown as a letter: A+ from 95, A from 88, B from 78, C from 65, and D below that. Each part of the lift has its own bar, such as **Pull under**, **Bar to body**, **Rhythm** and **Receive**, so you can see which part cost points.

The card title tells you what was graded:

- **Technique grade:** the lift is tagged, so the bar path and your body position were both read.
- **Path score:** no lift is tagged. The card says "Tag the lift for the full technique grade."
- **Strength grade:** a strength lift, graded rep by rep on bar path, consistency and speed curve. Bar speed itself is not graded because it follows the load.

If the app could not see you clearly, the card says the lift was graded on the bar alone. If the tracker lost the bar for much of the clip, the card says there is not enough tracking data to grade it, and the next step is to refilm. Where to put the phone is in [Where to put the phone](/help/bar-trace/filming/).

A light attempt, under 70% of your best for that lift, gets a note that heavy lifts can move differently. It never lowers the grade.

The chip at the bottom of the card, **Grading level**, sets how strict the grade is (Learning, Standard, Advanced or Masters). See [Pick a grading level](/help/bar-trace/film-a-lift/#pick-a-grading-level).

## Fix one thing first

**What the trace says** lists what the bar path showed. It leads with one fault: its name, how big it was, the cue to think about on the next rep, and a row of drills under **FIX WITH**. Tap the fault to see all corrections for it.

Below it, **Next priority** names a second fault, and **More observations** lists the rest. The app asks you to work on two at most, because chasing more fixes none of them. The earlier fault in the lift comes first, since it often causes the later one.

If nothing is flagged the card says so. Under it, **Seen this before? See your patterns** opens [Technique Doctor](/help/bar-trace/technique-doctor/), which reads many lifts instead of one.

If you tagged a miss on the linked set, the faults that match your tag lead the list, and the card says whether the trace agrees with how you felt it failed.

## Free and Pro

- **Free:** the grade, the fault card and the drills on every analysis, with three new analyses each calendar month. Bar Trace shows how many are left. Deleting a clip does not give one back.
- **Pro:** unlimited analyses. When the three are spent, **Analyse Without Limits** opens the Pro offer.

Re-analysing a clip you already have, for example after setting the lift window or the plate again, never uses an analysis. Delayed Replay does not either.

:::note[Android]
Android shows the same grade card, fault card and monthly allowance.
:::
