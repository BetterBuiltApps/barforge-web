---
title: "Youth mode: lighter planned weights and simple logging"
description: "A setting for lifters aged 13 to 17 training with a coach or guardian. It caps planned weights and keeps logging simple."
covers:
  - shared/ios/Core/Sources/BarforgeCore/Domain/YouthLoadPolicy.swift
  - shared/ios/App/App/YouthMode.swift
  - shared/ios/App/Features/Me/YouthModeSheet.swift
  - shared/ios/App/Features/Me/TrainingSettingsView.swift
  - shared/ios/App/Features/Train/Session/ActiveSessionView+SetCard.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/YouthModeViews.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/TrainingSettingsScreen.kt
verified_for: "1.11"
since: "1.11"
---

Youth mode is for lifters aged 13 to 17 with a coach or guardian. It keeps planned weights light and logging simple. It is free.

Train with a qualified coach watching. Technique comes before weight. Check with a doctor before starting, especially with high blood pressure, seizures, a heart condition or past chemotherapy.

## Turn it on

1. Open **Locker**, **Settings**, then **Training**.
2. Turn on **Youth mode**.
3. Read the sheet, then tap **Turn On**.

If the date of birth in your profile gives an age of 13 to 17, your profile also shows a line that opens the same sheet. To stop, turn the switch off. Your original numbers come back.

A session that is already open does not change. Youth mode applies from the next start, swap or added exercise.

## What happens to weights

- Planned weights stop at **60%** of your best for the snatch, clean, jerk and their variations, and **70%** for other lifts.
- Variations are capped lower. For example, a power snatch is capped at about 51% of your best snatch.
- A planned effort above RPE 7 becomes RPE 7.
- Weights are only ever lowered, and are rounded down to what your plates can build. Sets, reps and rest stay the same.
- A lowered row is marked **Youth cap**.
- With no record to work from, a percentage has no weight until you add one, and a fixed weight is left as written. Check those with your coach.
- The app does not suggest moving the weights up while youth mode is on. A made set can still earn a record.

These limits are Barforge's own cautious setting, not an official rule. **About the Data** in the app lists the sources behind them.

You can type a heavier weight and log it. A note under the weight then says it is above the youth cap and only to lift it with your coach watching. If a planned weight is lighter than the bar, use a technique bar or a dowel.

## Simple logging

You still have weight, reps, **Made**, **Miss**, the rest timer, notes and undo. The app leaves out the effort question and RPE control, the miss reason question, miss warnings, extra set offers, emphasis choices and the prompt to test your max.

## What else is left out

With youth mode on, or with a date of birth under 18, the app also leaves out:

- **Ready for a PR today?** and **Where your max is heading** on a lift's page.
- The offer of a plateau block on Train.
- The monthly challenges that ask for heavy sets or an effort rating (June, September and October).

Weight cut guidance in the Meet Planner is for adults only, and youth mode counts as under 18 there too.

## Printed sheets

A printed session plan says that planned weights are capped and has a blank line for a coach or guardian to sign by hand. The app never stores their name. A printed program says on its cover that weights are capped.

## Your data

The setting stays on this device. It is not synced or included in exports, and erasing all data removes it.
