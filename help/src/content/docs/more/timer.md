---
title: "Interval timer: EMOM, AMRAP, for time, work and rest"
description: "Run EMOM, AMRAP, for time and work and rest intervals in Tools, and with Pro put a barbell lift on the clock."
covers:
  - shared/ios/App/Features/Tools/IntervalTimer/IntervalTimerView.swift
  - shared/ios/App/Features/Tools/IntervalTimer/IntervalTimerModel.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/IntervalTimer.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/timer/IntervalTimerScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/timer/IntervalTimerViewModel.kt
verified_for: "1.11"
since: "1.11"
---

The **Timer** runs intervals with a large countdown. The timer modes are free. The percentage barbell timer is **Pro**.

## Pick a mode

| Mode | What it does | You set |
| --- | --- | --- |
| **EMOM** | A new round at every interval | Interval (30 seconds to 10 minutes) and rounds (up to 60) |
| **AMRAP** | As many rounds as possible in a set time | Total time (1 to 60 minutes) |
| **For Time** | Finish your work before the cap | Time cap (1 to 60 minutes) |
| **Work / Rest** | Work and rest in turns | Work and rest (5 seconds to 10 minutes) and rounds (up to 30) |

## Run it

1. Open **Tools**, then **Timer**.
2. Choose a mode and set it up.
3. Tap **Start**. You get 10 seconds to get ready.

Use **Pause**, **Resume** or **Discard** while it runs. In AMRAP and For Time, tap **Add a round** each time you finish one. The count shows at the end and is not saved.

With **Spoken countdown** on, the app says the last three seconds and each change between work and rest. It also vibrates.

The screen stays on while the timer runs. Keep the app open to hear the countdown. If you leave, the clock stays right but the cues stop, and if notifications are already allowed you get one when the timer ends. If you close the app mid-run, opening the Timer offers **Resume** or **Discard**. After 12 hours it shows only the summary.

## Percentage barbell timer (Pro)

This puts a lift on an EMOM clock, with the weight for every round.

1. Choose **EMOM** and turn on **Add barbell percentages**.
2. Pick **Snatch**, **Clean & Jerk**, or a starter or saved [complex](/help/train/complexes/).
3. Set **Reps** (1 to 5, single lifts only), **Start** (40 to 95%) and **Step per round** (0 to 5%). Percentages never pass 95%.
4. Tap **Start**.

Each round shows the weight, percentage and plates. For a complex, the percentage is of what its weakest part supports. If there is no max to work from, tap **Add a max**.

Tap **Made** or **Miss** for each round. When you pause or finish, you can fix any round that has started. Then tap **Save Session**.

The session is saved to your log with only the rounds you marked, named for the lift, such as "Snatch EMOM". Timer rounds do not set records.
