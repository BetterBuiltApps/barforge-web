---
title: Cycle Report
description: When a program ends, see where you started against where you finished and what limited you, so you can pick the next phase.
covers:
  - shared/ios/App/Features/Train/Programs/CycleReportView.swift
  - shared/ios/App/Features/Train/Programs/MyProgramsView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Progression/CycleReport.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/programs/CycleReportScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/programs/MyProgramsScreen.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/progression/CycleReport.kt
verified_for: "1.8"
since: "1.8"
---

The Cycle Report looks back over a program you finished or ended and compares the start with the end. It is a **Pro** feature.

## When you see it

- When you end a program, or finish its last session, the report opens for that program.
- Later, open **Train**, then **Programs**. **Previous Programs** lists your three most recent ended or finished programs, each with a **Cycle Report** link.

The Programs list is on the Train tab, in the row with PRs and Log Book.

## What is in it

1. The program name, its dates, and how many sessions you trained out of those planned, with the number skipped or missed.
2. **What to Run Next**: your limiter, one of Strength-limited, Conversion-limited, Balanced, Mixed signals or Not enough data. It is read from your strength ratios at the end of the program, and the card names the ratios it used. It may point to a program in the library.
3. **Records**: for each main lift, your record at the start and at the end, and the heaviest weight you made in the program.
4. **Ratios**: each strength ratio at the start and the end (needs two lifts for each one).
5. **Bar Speed**: for lifts you filmed, the average peak speed early in the program against late. Peak speed depends on the load, so compare clips at similar weights.

A card with too little data says so instead of guessing. For the ratios, see [Strength ratios](/help/more/strength-ratios/).

## Free and Pro

The Cycle Report is **Pro**. Without Pro, the screen shows a lock and an offer to see Pro, and nothing is calculated for you. Ending a program is free.

:::note[Android]
Same sections, same wording, and the same lock without Pro. It opens when a program ends and from **Previous Programs** afterwards.
:::
