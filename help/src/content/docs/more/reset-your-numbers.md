---
title: Reset your numbers
description: Lower the maxes your workouts load from after time off, illness or injury, without touching your PR history.
covers:
  - shared/ios/App/Features/Me/StrengthResetView.swift
  - shared/ios/App/Features/Me/SettingsView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Progression/StrengthBaseline.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/strengthreset/StrengthResetScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/SettingsScreen.kt
verified_for: "next"
since: "next"
---

Every percentage in a program or a built workout is a percentage of your records. After illness, injury or time off, those records are too heavy. Reset Your Numbers lets you say what you can lift now. It is free.

## Reset a lift

1. Open **Locker**, then **Settings**, then **Reset Your Numbers**.
2. Under each lift, type what you can lift today. Your record is shown beneath it.
3. Tap **Use these numbers**, then confirm.

Workouts now load off your numbers, not your records. Tap **Use my record** under a lift to put it back, or **Clear all resets** to return every lift to your records.

## What does not change

- Your PRs are not edited or deleted. Badges, trends and your Sinclair score stay as they were.
- A reset only lowers a number. Type a weight at or above your record and the app asks whether you meant to log a PR instead.
- Only lifts that already have a record are listed. With no records, the screen says **Nothing to Reset Yet** and offers **Set a Record**.

## How it ends

The number climbs back as you train. Once you set a new record above your reset number, that reset no longer applies to the lift. A check-in on a program session notes when a day is loading off your reset numbers, and [strength ratios](/help/more/strength-ratios/) read them too.

:::note[Android]
Settings has a **Reset Your Numbers** row too, with the same buttons and the same rules.
:::
