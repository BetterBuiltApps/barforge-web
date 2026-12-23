---
title: Plan back from your meet date
description: Enter your meet date and get a countdown, training blocks, a taper, rehearsal habits and a weight class pace laid out for you.
covers:
  - shared/ios/App/Features/Compete/MeetPlannerView.swift
  - shared/ios/App/Features/Compete/MeetPlanInputs.swift
  - shared/ios/App/Features/Compete/BodyweightPaceChart.swift
  - shared/ios/App/Features/Compete/SeasonTimelineCard.swift
  - shared/ios/App/Features/Tools/ToolsHubView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/MeetCountdown.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/MeetTaper.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/SeasonPlan.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/WeightClassPacing.swift
  - weightlifting/ios/WeightliftingDomain/Sources/BarforgeWeightliftingDomain/Domain/Sport/Weightlifting/WeightliftingMeetFormat.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/meet/MeetPlannerScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/meet/MeetPlannerSections.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/competition/MeetCountdown.kt
  - weightlifting/android/domain/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/sport/weightlifting/WeightliftingMeetFormat.kt
verified_for: "1.8"
since: "1.8"
---

Meet Planner works backwards from your competition date. It is a **Pro** feature. Without Pro the tile in Tools shows a lock and the screen offers Pro. Your openers and the day itself are in [Meet Day](/help/compete/meet-day/).

## Plan a meet

1. Open the **Tools** tab, then <!-- until next -->**Meet Planner** under **Compete**<!-- /until --><!-- since next -->**Meet Planner** under **Meet**<!-- /since -->.
2. Enter the **Meet name** and the **Date**.
3. Choose a **Priority**: **A** to peak for it, with the full build-up and the longest taper, **B** for a shorter run-in and taper, or **C** to train through it as a practice meet.
4. Optionally set a **Target class**. Classes follow the sex on your profile.

Everything saves as you type. Opening the screen alone plans nothing.

## What it lays out

- **Countdown:** days and weeks to go.
- **Training blocks:** the programs to run, in order, with their dates. For an A meet that is Strength Phase 1, then Specification Phase, then Competition Peak. A B meet runs the last two. A C meet has no blocks. Tap a block to open the program. A date too close for a full block says to keep your current training and taper.
- **Taper:** for the last 14 days, workouts the app generates ease off: about 80% of usual volume until a week out, about 60% in the last week with no heavier loads than you have recently planned, and the lightest volume for the final two days. On meet day they <!-- until next -->give recovery work only<!-- /until --><!-- since next -->stay very light<!-- /since -->. Programs have their own taper built in.
- **Rehearse meet day:** two habits with a start date that depends on priority, training with collars on (28, 21 or 14 days out for A, B or C) and warming up with the jumps the warm-up room will use (21, 14 or 7 days).
- **Making your class:** with a target class, your latest bodyweight is set against the limit and a sentence says whether your pace is on track. A chart appears once bodyweight is logged on two days. Add your bodyweight in your profile first. The open class has no limit, so there is nothing to make.

<!-- since next -->

Building to your first meet? [First Meet](/help/train/first-meet/) (Pro) is a program that ends on your meet day. While it is running toward your planned meet, **Training blocks** shows which week you are on instead of the list of programs.

<!-- /since -->

The planner does not set your openers. That happens when you start Meet Day.

## More than one meet

**Add a later meet** under **Later meets** plans up to three in all. Peak for the A meets and train through the rest. A **Season** timeline appears once you have more than one. Swipe a later meet to remove it. **Clear meet** removes the next one and moves the next later meet up. It asks first.

Planning guidance is not medical advice. Talk weight changes through with a coach or a physician.

:::note[Android]
Android has the same screen, sections and Pro lock.
:::
