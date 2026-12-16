---
title: Connect Apple Health or Health Connect
description: Turn on the four Health switches to adapt rest, suggest readiness, save workouts and offer your latest bodyweight.
covers:
  - shared/ios/App/Features/Me/HealthSettingsView.swift
  - shared/ios/App/Features/Me/SettingsView.swift
  - shared/ios/App/Features/Me/ProfileView.swift
  - shared/ios/App/Features/Train/Session/ReadinessSheet.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/HealthConnectSettingsScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/SettingsScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/ProfileScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/builder/ReadinessSheet.kt
verified_for: "1.8"
since: "1.8"
---

The app can read your heart rate, sleep and weigh-ins from Health and save your workouts there. Everything is off until you turn it on, and all of it is free.

## Open it

Open **Locker**, <!-- until next -->then **Settings**, then **Apple Health**.<!-- /until --><!-- since next -->then **Settings**, then **Apple Health** under **Health**.<!-- /since --> On Android the row is **Health Connect**, and it only appears when Health Connect is available on your phone.

<!-- until next -->

## The four switches

<!-- /until -->
<!-- since next -->

## The switches

<!-- /since -->

<!-- until next -->

- **Adapt rest to heart rate**: marks when your heart rate has mostly recovered, as a prompt on the rest card, not a change to the timer. See [Rest timer](/help/train/rest-timer/).

<!-- /until -->
<!-- since next -->

- **Adapt rest to heart rate** is on **Settings**, then **Training**, with the other rest settings. See [Rest timer](/help/train/rest-timer/).

<!-- /since -->
- **Suggest readiness**: on iPhone, suggests a level on the program Check In sheet ("Suggested: Normal") from HRV, resting heart rate and sleep, with the reasons. You always choose. On Android it does not suggest a level: the app reads only sleep, and a suggestion needs at least two of these measures.
- **Save workouts to Health**: finished sessions count toward your Fitness rings. On Android the switch is **Save workouts to Health Connect** and saves each session as a workout.
- **Sync bodyweight**: offers your latest weigh-in when it is newer than the one you saved, and never overwrites it by itself. On iPhone, tap **Use Health value** under bodyweight in your profile.

<!-- since next -->

**Sync bodyweight** and **Suggest readiness** also put each training day's body weight and the previous night's sleep in the [Log Book](/help/train/log-book/#body-weight-and-sleep) (on Android, for the last 30 days).

<!-- /since -->

Each switch asks for permission when you turn it on. If a switch is greyed out, Health is not available on that device. Turning a switch off stops it using the data. On Android, take back the permission itself in Health Connect.

On iPhone, if workouts will not save, allow the app under Health, **Sharing**, **Apps**.

## Heart rate needs a source

Readings must be fresh. Without a watch or sensor that writes heart rate to Health, the rest card falls back to the normal timer.

:::note[Android]
The same four switches, with **Health Connect** in place of Apple Health.
:::
