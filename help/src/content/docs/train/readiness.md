---
title: Readiness outcomes
description: See how your pre-session check-in answers line up with the work sets you actually made.
covers:
  - shared/ios/App/Features/Train/History/ReadinessOutcomeCard.swift
  - shared/ios/App/Features/Train/History/JournalTrendsView.swift
  - shared/ios/App/Features/Train/Session/ReadinessSheet.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/ReadinessOutcomes.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Readiness.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/journal/ReadinessOutcomeCard.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/journal/JournalTrendsScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/builder/ReadinessSheet.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/ReadinessOutcomes.kt
verified_for: "next"
since: "next"
---

Readiness outcomes answer one question: when you say you feel flat, do you really miss more? It sets your check-in answers beside the work sets you made. It is free.

## Where the check-in comes from

Before a program session starts, a **Check In** sheet asks how you feel: **Fresh**, **Normal**, **Tired** or **Smoked**. Tired eases that day's weights by 5% and Smoked by 10%. Fresh and Normal leave them as programmed. Your answer is saved with the session. Sessions from **Build My Workout** use a different check-in and do not feed this chart.

## Open it

1. Open **Train**, then **Log Book**.
2. Tap **Trends**.
3. Scroll to **Readiness and results**.

## How to read it

- One bar per answer you have used. Its height is the share of work sets you made, with the count (for example 18/20) above it.
- After at least 3 sessions on each side, a sentence compares your tired or smoked days with your fresh or normal days. A gap under 5 percentage points reads as about the same.
- Use **Show charts as tables** in Settings, or the table toggle under the chart, for the same numbers as text.

Only finished sessions count. Warm-ups and skipped sets are left out, so it counts made and missed work sets only. Until you have answered the check-in on a few sessions, the card tells you to do so.

The page opens with "Nothing to chart yet" until you have a rating, a reflection or a check-in on record.

:::note[Android]
The same card, in the same place: Train, Log Book, Trends, Readiness and results.
:::
