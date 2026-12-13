---
title: Strength ratios
description: Set your lifts against each other to see which one is lagging and what your generated sessions do about it.
covers:
  - shared/ios/App/Features/Tools/StrengthRatiosView.swift
  - shared/ios/App/Features/Tools/ToolsHubView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/RatioCatalog.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/StrengthRatiosScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/ToolsHubScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/RatioProfileChart.kt
verified_for: "1.8"
since: "1.8"
---

Strength ratios compare your lifts with each other, such as clean and jerk against snatch, to find the one holding you back. It is free.

## Open it

Open **Tools**, then **Strength Ratios** (under Diagnose, "Find your limiter"). A summary also sits on the PR Tracker and links here.<!-- since next --> On the Train tab, when a ratio is what today's session is working on, it shows as a box with its target.<!-- /since -->

## What you see

1. **Primary limiter**: the ratio furthest out of range, with your number, its ideal range and what to do about it. When every ratio you have entered is in range, it says so.
2. **Balance**: all your ratios on one chart and a count such as "5 of 10 in range". It needs two ratios to appear. Tap a row to jump to its card.
3. Boxes for each lift, filled from your PRs. Type a different number to try "what if", and every verdict updates. Nothing you type here is saved as a record.
4. One card per ratio: your value, the ideal range, a status dot<!-- until next -->, advice, and a small history line once there are two points<!-- /until --><!-- since next --> and advice. The primary limiter's card also has a small history line once there are two points<!-- /since -->.

There are ten ratios: C&J : Snatch, Front Squat : Clean, Back Squat : Front Squat, Snatch : Front Squat, Power Snatch : Snatch, Power Clean : Clean, Snatch : Back Squat, C&J : Back Squat, Snatch Balance : Snatch and Overhead Squat : Snatch.

A ratio needs both of its lifts. If one is missing, the card says which ("Needs Snatch and Back Squat") and the header counts how many ratios are waiting on a lift.

The free web versions are the [strength ratios calculator](/calculators/strength-ratios/) and the [snatch to clean and jerk ratio calculator](/calculators/snatch-to-clean-and-jerk-ratio/).

## Does it change your sessions

Under the limiter the screen says one of three things: your generated sessions favour work for this limiter, it is not far enough out yet, or it is a technique limit that does not change your sessions. The ranges are a coaching convention, not a test.

If you have used [Reset Your Numbers](/help/more/reset-your-numbers/), the screen reads those numbers for the lifts you reset and says so.

:::note[Android]
The same screen, under **Tools**, with the same sections and counts.
:::
