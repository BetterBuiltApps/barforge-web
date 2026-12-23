---
title: Build My Workout
description: Answer a short check-in and get a session built around your energy, sore muscles and time, with a note saying why.
covers:
  - shared/ios/App/App/CreateWorkoutSheet.swift
  - shared/ios/App/Features/Train/Builder/CheckInSheet.swift
  - shared/ios/App/Features/Train/Builder/WorkoutBuilderView.swift
  - shared/ios/App/Features/Train/Builder/LabNotesCard.swift
  - shared/ios/App/Features/Discovery/DiscoveryRouter.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/CreateWorkoutSheet.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/builder/BuilderCheckIn.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/builder/WorkoutBuilderScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/discovery/DiscoveryNavigation.kt
verified_for: "1.8"
since: "1.8"
---

Build My Workout makes today's session when you are not following the plan, or have no plan. You say how you feel, the app drafts a session, and you change anything before you start. It is free.

## Build one

1. Tap **Build**, the plus in the middle of the tab bar.
2. Tap **Build My Workout** ("Around how you feel today").
3. In <!-- until next -->**Check In**<!-- /until --><!-- since next -->**Build My Workout**<!-- /since -->, set your **Energy** (Wrecked, Tired, OK, Good or Strong), tick any **Sore muscles**, and pick **Time available** (Open, 30m, 45m, 60m or 90m).
4. Optionally tick what you want to train under **What are you training?**. Leave it blank and the app chooses.
5. Tap **Load It Up**, read the draft, then tap **Send It** to start.

You can also open it from **Explore features** in the Locker tab. If a workout is already open, the app asks about it first.

## What it uses

The check-in asks about energy, soreness, time and blocks. It does not ask how you slept. Sore muscles are filled in from your recent training, so you only adjust them, and a sore muscle is kept out of the draft unless you tick its block, which is then built with less work. A recent injury you logged adds a pain check to the form. Tired days get lighter work.

The **How this session was built** note on the draft says why each block is there and what the time limit cut.<!-- since next --> The Volume or Intensity slider may not start at Standard, for example because of your age group or your check-in energy. A line under the slider says why, and it goes away once you move it.<!-- /since --><!-- since next --> If your sore muscles rule out all the lifting, the draft may be only conditioning, and the note says **No lifting today** and why.<!-- /since -->

For the details of the draft, swapping exercises and the loads, see [Build a custom weightlifting workout](/help/train/build-a-workout/).

## Sleep and readiness

Sleep only comes in through the readiness check-in at the start of a program session: with **Suggest readiness** on in your health settings, the app on iPhone suggests a level from your sleep and other readings (see [Connect Apple Health or Health Connect](/help/more/health/)). On Android no level is suggested. That check-in belongs to programs, not to Build My Workout.

:::note[Android]
<!-- until next -->

The same Check In screen, with the same rows and the same **Load It Up** and **Send It** buttons.

<!-- /until -->
<!-- since next -->

The same screen, with the same rows and the same **Load It Up** and **Send It** buttons.

<!-- /since -->
:::
