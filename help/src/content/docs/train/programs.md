---
title: "Weightlifting programs: pick and run one"
description: "Choose one of the built-in weightlifting programs, follow each session, and handle the days you miss without losing your place."
covers:
  - shared/ios/Docs/FEATURES.md#Programs (`Train/Programs/`)
  - shared/ios/Docs/FEATURES.md#Missed sessions (`Train/MissedSession/`)
  - shared/ios/App/Features/Train/Programs/ProgramDetailView.swift
  - shared/ios/App/Features/Train/Programs/MyProgramsView.swift
  - shared/ios/Core/Sources/BarforgeCore/SeedData/ProgramTemplates/ProgramTemplates.swift
  - shared/ios/App/Features/Train/Programs/CycleReportView.swift
  - shared/ios/App/Features/Train/MissedSession/MissedSessionView.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/programs/ProgramDetailScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/programs/CycleReportScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/MissedSessionSheet.kt
  - shared/ios/Core/Sources/BarforgeCore/Domain/MissedSessionPolicy.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Progression/LoadProgression.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Progression/RPEChart.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/ProgramEngine.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Crucible/Signals/CrucibleAthleteSignals.swift
  - shared/ios/App/Features/Train/Session/ReadinessSheet.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/programs/MyProgramsScreen.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/MissedSessionPolicy.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/progression/LoadProgression.kt
  - shared/ios/App/Features/Train/Dashboard/StartTrainingSection.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/TrainDashboardScreen.kt
verified_for: "1.8"
---

A program is a multi-week plan with every session laid out for you. Use one when you want structure instead of deciding each day.

<video controls playsinline preload="none" poster="/help/videos/v2/D1-poster.webp" width="300" aria-describedby="D1-desc">
  <source src="/help/videos/v2/D1.mp4" type="video/mp4">
  <track kind="captions" src="/help/videos/v2/D1.vtt" srclang="en" label="English" default>
</video>

<p id="D1-desc"><em>Video, 22 seconds, with narration and captions. Build, then Start a Program. The rest are marked Pro. 4x2 at 63% shows as 79 kg.</em></p>

## Start a program

1. Tap the **Build** button, then **Start a Program**.
2. Browse the list. Each card shows the number of weeks, the level and the days per week.
3. Open one to preview its weeks and days.
4. Tap **Start This Program**, then **Start Today**. The program begins today. If you already have a program running, the app asks before it abandons that one, and the sessions you finished stay in your Log Book.

Beginner Foundation is free. Every other program is Pro, including the Classic Systems below. To write your own, see [Write your own program](/help/train/program-builder/).

To check working weights without the app, see the free [weightlifting percentage chart](/calculators/percentage-chart/).

<!-- since 1.11 -->

Three programs have their own guides: [First Meet](/help/train/first-meet/), which ends on your meet day, [Jerk Specialty](/help/train/jerk-specialty/) and [Comeback](/help/train/comeback/). All three are Pro. On a program day the app can also [offer a drill](/help/train/drill-offers/) for a fault that keeps coming back.

<!-- /since -->

<!-- since 1.11 -->

The list also has three 4-week plateau blocks, for the snatch, the clean and jerk and the squat. They are Pro. The app can offer one when a lift stalls: see [Plateau breaker](/help/train/plateau-breaker/). For a new goal every month, see [The monthly challenge](/help/more/monthly-challenge/).

For lifters 35 and over, see [Masters Power and Blocks](/help/train/masters/#masters-power-and-blocks-pro), also Pro.

<!-- /since -->

## Classic systems (Pro)

Below the Program Library, **Classic Systems** holds four programs built on the principles of well-known national training traditions:

- **Bulgarian-Style High Frequency**: 6 weeks, 5 days. The classic lifts and squats, worked up to a heavy single by feel each day, then back-off singles.
- **Soviet-Era Multi-Lift**: 8 weeks, 4 days. A wide range of variations and pulls, in two waves with an easier week between.
- **Chinese-Style Volume and Strength**: 8 weeks, 5 days. High squat and pull volume, with upper back and posterior chain work every day.
- **Russian-Style Squat Cycle**: 6 weeks, 3 days. A squat block that ends in a test single, with light technique work to keep the lifts sharp.

Open one to see its tradition card, such as **The Bulgarian Tradition**: the principles it is built on and how it was adapted. The sets and percentages are the app's own, not a copy of any team's plan, and each is scaled to one session a day, since the originals were written for full-time athletes training more than once a day.

On a daily-heavy-single day, the back-off sets are a percentage of the top single you actually made, so their weight appears once you log it.

<!-- since 1.5 -->

## Complexes in a program (Pro)

In Program Builder, a day's exercise list includes complexes beside single lifts. See [Build and log a complex](/help/train/complexes/).

:::note[Android: adding complexes]
On Android, **Add exercise** in Program Builder lists single lifts only. Use **Add complex** on a day, or **Make it a complex** on an exercise row. The list opened by **Swap** shows complexes too.
:::

<!-- /since -->

Without Pro you can still open a Pro program and read its first week. **Unlock with Pro** at the bottom takes you to the upgrade.

:::note[Android: unlocking Pro]
On Android, **Unlock with Pro** opens Settings, Subscription, where you choose a plan.
:::

## How sessions are made

You do not build the sessions. Each day in the program lists its exercises, sets and reps, and most weights are a percentage of your record for that lift. When you start a day, the app turns those percentages into real weights using your current records, so the loads follow your progress.

<!-- since 1.5 -->

Starting a day opens a short check-in first. The percentages stay as the program wrote them, but the number they come from can move with what your recent sessions show: a lift you made cleanly can go up a little, a lift you missed stays where it was, and a lift you keep missing or stalling on backs off. The check-in lists each lift whose weight moved and why, and you can turn that off for the day. A rough day, or a recovery or injury warning the app has picked up, can also lower the day's weights.

<!-- /since -->

<!-- since 1.8 -->

The number a program's percentages come from, your training max, now reads the effort you log. A hard set of 6 reps or fewer at RPE 8 or more counts for what the effort says you had left: 100 kg for 5 at RPE 8 reads as about 120 kg, where the same set with no effort logged reads as about 117 kg. Sets with a lighter or missing RPE are read by reps alone, as before, and an estimate can lift the training max at most 5% above your record. See [Are you getting stronger?](/help/train/prs-and-log-book/#are-you-getting-stronger).

If you train on your own, the same check-in starts with a line saying whether you are rested for a heavy session. See [Are you rested for a heavy session?](/help/train/rested-for-heavy/).

<!-- /since -->

<!-- since 1.5 -->

A lift is only backed off after a stall when you were really straining on it: a missed rep, a set short of its reps or well under its prescribed weight, or, where the sets carry no percentage, an effort of RPE 8 or more. If a program holds a lift at 68% and you made every rep at that weight, you are not backed off for it, however hard it felt. A rise is a small weekly step, paid in whole kilos when the usual plate step would round down to nothing, so lighter lifters can advance too. After a long break the weights you start from are at first a little under your record. Rises and back-offs land on a weight your gym's bar and plates can build, so a pound gym moves in the plate steps it really has, not in a fractional number.

<!-- /since -->

<!-- since 1.8 -->

### Reps count too

A set you made but finished short of its reps is not treated as a full make. How the next session responds depends on the lift:

- **Snatch, clean, jerk and their variants** (power, hang, block) are judged on made reps, the way percentage programs are run. A set that finished even one rep short keeps the weight where it was next time. Finish short two sessions in a row and the lift backs off.
- **Squats, pulls, presses and accessories** read your reps and your RPE together. One set a single rep short keeps the weight. A set two or more reps short, or two or more sets short, backs the lift off. When every set made its reps and your effort was at least a point under the target (or RPE 7 or less when there was no target), the next rise can take an extra plate step, sized from what those reps at that effort say you can lift.
- On a squat, pull or press with a target RPE, a weight is held when your effort ran more than half a point over the target. With no target, the line is RPE 8, as before.

The check-in before the day names the reason, for example "A set finished 2 reps short at 140 kg last time."

:::note[Android: reps count]
Android applies the same rules and shows the same reasons.
:::

<!-- /since -->

<!-- since 1.5 -->

**When recovery is well down.** If Suggest readiness is on in Health settings and today's HRV, resting heart rate and sleep are clearly below your usual, the Check In sheet shows "Held to Tired today" with the numbers behind it. Fresh and Normal then start the session at Tired, which eases fixed weights by 5%. Turn off "Apply this" on the card to train at the level you pick. It only uses readings from today, and it never raises your weights.

:::note[Android: sleep from Health Connect]
Android reads only sleep from Health Connect. It does not read HRV or resting heart rate. Sleep alone can suggest a level, but the "Held to Tired today" card needs heart readings, so it does not appear on Android.
:::

<!-- /since -->

Open today's session from the Train tab and it runs in the same live screen as any other workout.

<!-- since next -->

### Coming back after a break

After more than four weeks without training a lift, its training max starts lower. It then climbs back to your record over about four weeks of training, rather than returning in full after one session. Making the record weight again ends the climb at once.

<!-- /since -->

## Pause, end or restart

On the running program's own page you can **End Program** or **Restart from Week 1**. The Programs list offers ending only. Both ask you to confirm. Ending only stops the remaining schedule. Sessions you already finished stay in your Log Book.

<!-- since 1.5 -->

Restarting a Pro program starts it again from the beginning, so it needs Pro. If your subscription has ended, you can still continue or end a Pro program you started, but **Restart from Week 1** is not offered until you have Pro again. Beginner Foundation and your own programs can always be restarted.

:::note[Android: restarting without Pro]
On Android, the Restart from Week 1 button is replaced by a line saying that restarting needs Pro. Continue Program and End Program stay available.
:::

<!-- /since -->

## Skipping and missed days

<!-- since 1.5 -->

To skip a day on purpose, open the three dots menu on the Today card on the Train tab and tap **Skip Today** before you start it. The day is recorded as skipped and the program carries on with the next one.

<!-- /since -->

If a scheduled day passes without a session, the app asks what to do about it:

![The missed session sheet with three choices: Skip it, Reschedule and Merge into next.](../../../assets/screens/missed-session.png)

- **Skip it:** logged as missed, and the program continues from tomorrow. Good late in a cycle, in a deload week, or when you chose to rest.
- **Reschedule:** the session moves to today and later sessions shift back a day. Good for a single miss early on.
- **Merge into next:** a reduced version is added to your next session, so you keep some of the volume without doubling the load.<!-- since 1.5 --> Accessories are dropped, the sets are halved, and any prescribed pause stays. Its lifts go in with that day's lifts, ahead of the pulls and squats, and if both days have a squat you do only the one already planned. If your next session already holds a merged day, it goes to the one after. When there is no later session to add it to, for example on the last day of a program, Merge is greyed out.<!-- /since -->

<!-- since 1.5 -->

If you skip or merge a session that was holding a merged day, that merged day moves on to your next free session rather than being lost.

<!-- /since -->

If you missed several days, you get one question about the most recent one. The older days are logged as missed once you choose. If you close it without choosing, nothing changes and it asks again next time.

<!-- since 1.5 -->

### Optional days

Some programs offer a day you can take or leave. In the Masters Cycle, the fourth day each week is an optional technique and accessory session. If you train it, it counts like any other day. If you let it pass, the app does not ask about it, does not count it as missed or skipped, and does not hold the program open for it.

<!-- /since -->

:::tip
Not sure? Skip it. One missed session does not break a program.
:::

<!-- since 1.5 -->

## The cycle report (Pro)

When a program ends, Pro members see a report of what it changed:

- Your records at the start against the end. The report runs through the whole of the program's last day, so a final test day or heavy singles day counts.
- Your strength ratios, start to end.
- Bar speed early against late, if you filmed enough clips.
- What to run next, with a suggested program.

Ending from inside a workout does not interrupt you with the report. **Previous Programs** on the Programs list shows your three most recent ended or finished programs, each with its report.

![The Train tab with an active program: a Start Today's Program button, today's session, and this week's schedule.](../../../assets/screens/train-dashboard.png)

<!-- /since -->
