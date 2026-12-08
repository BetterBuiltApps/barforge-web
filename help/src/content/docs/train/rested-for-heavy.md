---
title: "Are you rested for a heavy session?"
description: "Train tells you, from the sessions you logged, whether you are rested for a heavy session or whether light work fits today."
covers:
  - shared/ios/Core/Sources/BarforgeCore/Domain/RestAdvice.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/RestAdviceCopy.swift
  - shared/ios/App/Features/Train/Dashboard/RestAdviceCard.swift
  - shared/ios/App/Features/Train/Dashboard/DashboardView.swift
  - shared/ios/App/Features/Train/Builder/CheckInSheet.swift
  - shared/ios/App/Features/Train/Session/ReadinessSheet.swift
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/RestAdvice.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/RestAdviceCard.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/RestAdviceFeed.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/builder/BuilderCheckIn.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/builder/ReadinessSheet.kt
verified_for: "1.8"
since: "1.8"
---

When you train on your own, nobody tells you whether today is a day to go heavy. The **Train** tab does. From your recent sessions, your age and, if you use it, your Health data, it says either that you are ready for a hard session or that light work fits today and heavy work is better in about so many hours. It is a guideline, not a rule, and it never changes a weight.

## Where you see it

1. **Train tab.** A card under the start of your workout. Ready reads **Ready for a hard session**. Otherwise it reads **Light work fits today. Heavy work in about 20 hours.**, with the hours or days to wait.
2. **The check-in before you build a workout.** The same line sits at the top of the check-in that opens after **Build My Workout**. See [Build a workout](/help/train/build-a-workout/).
3. **The check-in before a program day.** The same line sits at the top of the **Check In** sheet that opens when you start a program day. See [Training programs](/help/train/programs/).

It is free. It only shows when your profile names no coach. If it names one, your coach plans the spacing and the app stays quiet. It also stays hidden until you have logged a session in the last 7 days.

## What it looks at

- **Heavy sessions.** A session counts as heavy when any working set was at 90% or more of your record, or was rated RPE 9 or more.
- **Big sessions.** A session also counts when you did at least a quarter more working sets than you usually do. The app compares it with your other sessions from the four weeks before it, and needs at least four of them to judge.
- **Your age.** After a heavy session the guideline is 24 hours for ages 20 to 34, and for anyone younger. For older lifters it grows: 48 hours for 35 to 44, 60 for 45 to 54, 72 for 55 to 64 and 84 for 65 and over. After a big session it is 18 hours, and for the older bands 12 hours less than their heavy gap. The card says which age range it used.
- **No birth date.** The app uses the ages 20 to 34 guideline and says so. Tap **Add your birth date for age-adjusted rest** to open your profile.
- **Health data.** If **Suggest readiness** is on in your Health settings and today's reading is fresh, a day that reads Tired adds 12 hours and a day that reads Smoked adds 24. Health data only ever lengthens the wait, never shortens it, and the card shows the extra as its own line.
- **Unrated sets.** Working sets with no record to compare against and no RPE cannot be judged. When there are some, the card says so, because a heavy session could be hiding among them.

Light sessions never ask you to wait.

:::note[Android]
On Android the card and the line in the check-ins read the same, with the same guideline hours. Health data does not lengthen the wait on Android: the app reads only sleep from Health Connect, which is not enough on its own to read a day as Tired or Smoked.
:::
