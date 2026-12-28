---
title: Rest timer, spoken cues and heart rate
description: How the rest timer runs between sets, what the Next line shows, how to hear the last seconds of a rest, and what the heart rate setting does.
covers:
  - shared/ios/App/Features/Train/Session/ActiveSessionView+Rest.swift
  - shared/ios/App/Features/Train/Session/ActiveSessionModel+RestTimer.swift
  - shared/ios/App/App/RestCueSpeaker.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/RestCues.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Builder/RestAdaptation.swift
  - shared/ios/App/Features/Train/Session/HeartRateService.swift
  - shared/ios/App/Features/Me/TrainingSettingsView.swift
  - shared/ios/App/Features/Me/HealthSettingsView.swift
  - shared/ios/App/Features/Me/SettingsView.swift
  - shared/ios/Widgets/RestTimerLiveActivity.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/session/SessionRestCard.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/session/ActiveSessionRest.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/session/RestHeartRate.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/service/RestCueSpeaker.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/TrainingSettingsScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/HealthConnectSettingsScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/SettingsScreen.kt
verified_for: "1.8"
since: "1.8"
---

The rest timer starts by itself when you log a set, so you can load the bar and watch the clock. Everything on this page is free.

## How it runs

- The first logged set of a session starts the clock. Before that there is nothing to rest from.
- Only loaded sets start a rest. A run or a plank does not.
- With **Countdown rest timer** on, it counts down. Tap **+30s** to add time, **Reset** to go back to the full rest, or **Skip** to end it. With it off, it counts up like a stopwatch, with **Reset** and **Dismiss**.
- Open **Locker**, **Settings**, then **Training** to set **Default rest** (0:30 to 10:00 in steps of 15 seconds), **Countdown rest timer** and **Rest timer alert**. The alert signals when rest is up, even backgrounded or locked.
- A rest set on the exercise, by your program or in the builder, wins over your default.

## The Next line

While you rest, the card shows what is coming up, for example **Next: 72 kg × 2**, in your unit. Load the bar without scrolling back to the set card. It only appears when the next set has a weight.

On iPhone the same line shows on the Lock Screen and in the Dynamic Island while a rest runs.

## Spoken rest cues

Open **Locker**, **Settings**, <!-- until next -->and under **Accessibility** turn on **Spoken rest cues**<!-- /until --><!-- since next -->then **Training**, and turn on **Spoken rest cues**<!-- /since -->. It is off by default.

- On a countdown of 60 seconds or more, the app says "30 seconds" when 30 seconds are left.
- When the rest ends it says "Rest over", then the next set, such as the exercise, set number, reps and weight.
- With the countdown off, only "Rest over" is said, when the timer passes its target.

Each cue is said once per rest.

## Heart rate

Open **Locker**, **Settings**, <!-- until next -->then **Apple Health** (**Health Connect** on Android) and turn on **Adapt rest to heart rate**<!-- /until --><!-- since next -->then **Training**, and turn on **Adapt rest to heart rate**<!-- /since -->. This does not change the timer. When fresh heart rate readings are available, the rest card shows your heart rate and how far you have recovered, such as "60% recovered". Once you are mostly recovered, and at least 60 seconds into the rest, it shows **Recovered, go**. You also feel one haptic. It is a prompt, not a verdict.

With no recent readings, which is common without a watch or heart rate sensor writing to Health, you simply get the normal timer. See [Connect Apple Health or Health Connect](/help/more/health/).

:::note[Android]
The same switches and wording: **Default rest**, **Countdown rest timer** and **Rest timer alert** under Training, <!-- until next -->**Spoken rest cues** under Accessibility, and **Adapt rest to heart rate** under Health Connect.<!-- /until --><!-- since next -->**Spoken rest cues** and **Adapt rest to heart rate** under Training.<!-- /since --> The Next line and **Recovered, go** appear on the rest card the same way.
:::
