---
title: Readiness outcomes
description: See how your pre-session check-in answers line up with the work sets you actually made.
covers:
  - shared/ios/App/Features/Train/History/ReadinessOutcomeCard.swift
  - shared/ios/App/Features/Train/History/JournalTrendsView.swift
  - shared/ios/App/Features/Train/Session/ReadinessSheet.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/ReadinessOutcomes.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Readiness.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Journal/ReflectionTrends.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/journal/ReadinessOutcomeCard.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/journal/JournalTrendsScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/builder/ReadinessSheet.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/ReadinessOutcomes.kt
verified_for: "1.8"
since: "1.8"
---

Readiness outcomes answer one question: when you say you feel flat, do you really miss more? It sets your check-in answers beside the work sets you made. It is free.

## Where the check-in comes from

Before a program session starts, a **Check In** sheet asks how you feel: **Fresh**, **Normal**, **Tired** or **Smoked**. Tired eases that day's weights by 5% and Smoked by 10%. Fresh and Normal leave them as programmed. Your answer is saved with the session. Sessions from **Build My Workout** use a different check-in and do not feed <!-- until next -->this chart<!-- /until --><!-- since next -->this comparison<!-- /since -->.

## Open it

1. Open **Train**, then **Log Book**.
2. Tap **Trends**.
3. Find **Readiness and results**.<!-- since next --> It appears once there is a comparison to make.<!-- /since -->

<!-- until next -->

## How to read it

- One bar per answer you have used. Its height is the share of work sets you made, with the count (for example 18/20) above it.
- After at least 3 sessions on each side, a sentence compares your tired or smoked days with your fresh or normal days. A gap under 5 percentage points reads as about the same.
- Use **Show charts as tables** in Settings, or the table toggle under the chart, for the same numbers as text.

Only finished sessions count. Warm-ups and skipped sets are left out, so it counts made and missed work sets only. Until you have answered the check-in on a few sessions, the card tells you to do so.

The page opens with "Nothing to chart yet" until you have a rating, a reflection or a check-in on record.

:::note[Android]
The same card, in the same place: Train, Log Book, Trends, Readiness and results.
:::

<!-- /until -->

<!-- since next -->

## How to read it

**Readiness and results** shows two boxes, **Tired days** and **Fresh days**, each with the share of work sets you made. Tired days are the sessions you answered Tired or Smoked, and fresh days are Fresh or Normal. A sentence under them says whether easing the weights on tired days looks worth it. A gap under 5 percentage points reads as about the same.

The boxes appear once you have at least 3 finished sessions on each side and at least 3 missed sets between them. Warm-ups and skipped sets are left out.

## Slipping ratings

The same screen lists any reflection rating that has moved the wrong way over your last 6 rated reflections, such as fatigue going up or sleep going down. Each box shows where it is now out of 5 and where it was. A rating needs 4 entries before it can show here. Tap **See what drives your lifts** to check whether it matters to your lifting (see [See what is moving your lifts](/help/train/strength-drivers/)).

With nothing to compare and nothing slipping, the screen says **Nothing to report**.

:::note[Android]
The same screen, in the same place: Train, Log Book, Trends.
:::

<!-- /since -->
