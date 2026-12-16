---
title: "Weightlifting calculators and plate loader"
description: "Load a barbell plate by plate and estimate a one-rep max in the Tools tab, plus what every weightlifting calculator in the app does."
covers:
  - shared/ios/Docs/FEATURES.md#Tab 3, Tools
  - shared/ios/App/Features/Tools/ToolsHubView.swift
  - shared/ios/App/Features/Tools/BarbellLoaderView.swift
  - shared/ios/App/Features/Tools/OneRMView.swift
  - shared/ios/App/Features/Tools/ToolRoute.swift
  - shared/ios/App/Features/Train/ExerciseLibrary/ExerciseLibraryView.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/ToolsHubScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/BarbellLoaderScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/OneRMScreen.kt
  - shared/ios/App/Features/Compete/MeetDayView.swift
  - shared/ios/App/Features/Compete/MeetPlannerView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/MeetCountdown.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/RecentWin.swift
  - shared/ios/App/Features/Tools/HandCareView.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/HandCareScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/TrainingPercentScreen.kt
  - weightlifting/ios/App/Features/Tools/RobiView.swift
  - weightlifting/android/flavor/main/java/com/betterbuiltapps/liftinglab/features/tools/RobiScreen.kt
  - shared/ios/Core/Sources/BarforgeCore/Domain/RobiCalculator.swift
  - weightlifting/data/iwf_weight_classes.json
  - shared/ios/App/Features/Compete/ActiveMeetView.swift
  - shared/ios/App/Features/Compete/MeetSetupView.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/meet/ActiveMeetContent.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/meet/MeetPlannerSections.kt
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/MeetTaper.swift
  - weightlifting/ios/App/Features/Tools/SinclairView.swift
  - weightlifting/android/flavor/main/java/com/betterbuiltapps/liftinglab/features/tools/SinclairScreen.kt
  - weightlifting/data/world_records.json
verified_for: "1.8"
---

The Tools tab holds quick calculators and planners. They work offline, and weights show in the unit you chose in Settings, except on Meet Day, which is always in kilograms, as competitions are.

![The Tools tab, <!-- until next -->with tools grouped under Prep, Diagnose, Calculate and Compete.<!-- /until --><!-- since next -->with tools grouped by what they are for.<!-- /since -->](../../../assets/screens/tools-hub.png)

<video controls playsinline preload="none" poster="/help/videos/v2/I4-poster.webp" width="300" aria-describedby="I4-desc">
  <source src="/help/videos/v2/I4.mp4" type="video/mp4">
  <track kind="captions" src="/help/videos/v2/I4.vtt" srclang="en" label="English" default>
</video>

<p id="I4-desc"><em>Video, 21 seconds, with narration and captions. 100 kg: 25 + 15 per side, exact. 103 kg on a 15 kg bar, exact.</em></p>

## What is in there

<!-- until next -->

**Prep**

- **Warm-Up**: a guided warm-up, using your own routine if you have written one.

- **Complex Builder** (Pro): chain lifts on one bar and check every transition. See [Build and log a complex](/help/train/complexes/).

- **Exercise Library**: every lift in the app, with demos, cues and a search. It is also on the Train tab.<!-- since next --> It now has the Bulgarian split squat, which you can load with a bar or dumbbells.<!-- /since --> It includes hamstring and posterior chain work such as Romanian, dumbbell, single-leg and snatch-grip RDLs, leg curls, Nordic curls and barbell hip thrusts. Leg curls need a leg curl machine, which you can add to your gym in Locker, under My Gyms.
- **Hand Care**: keeping calluses low, looking after your hands while you train, what to do when the skin tears, and when to get it looked at. General care tips, not medical advice.

**Calculate**

- **Training %**: working weights at each percentage of a lift, with the plates to load. A lift you reset under Reset Your Numbers loads from that number, not its old record. Its intensity zones guide has five bands that line up with the rest of the app, including the reps per set in the table above it.
- **Barbell Loader**: shows which plates to put on the bar for a target weight.
- **kg ↔ lb**: converts between the two.

The Sinclair, Robi, total, total goal, weight class, meet attempt, 1RM, plate, barbell weight, warm-up, volume, percentage, percent of max, reps at a percentage, Sinclair equivalent, bodyweight multiple, rep max, training max, average intensity, Sinclair by weight class, back-off sets, Prilepin, ratio and kg to lb calculators are also free on the web, without the app, at [barforgeweightlifting.com/calculators](/calculators/).

**Diagnose**

- **1RM Estimator**: estimates your one-rep max from a lighter set.
- **Strength Ratios**: compares your lifts against each other to show what is holding you back.

**Compete**

- **Meet Day** (Pro): a warm-up room and six-attempt board, with a clock for attempt timing and a check of your attempts against the platform rules. Type your official weigh-in on the setup screen, or change it on the meet screen once you have weighed in: the Sinclair score and the saved meet use that number, not the weight in your profile. The attempt count, the warm-up marker and the clock stay where you left them if you switch tabs or the app closes mid-meet. So does the lift you switched to, on iPhone and on Android, including when you back out to the Tools tab and return. The warm-ups build to your first attempt as it stands on the board, so if you change your opener, the warm-ups and the hold weight change with it. The warm-up card only shows a **Hold** weight while the session is running long and you should repeat a lighter set to mark time, and it never asks for more than the heaviest warm-up you have taken. If you have not taken a warm-up yet, it says **Wait**.

- **Meet Planner** (Pro): counts down to your meets and works your training blocks backward from them. Opening it does not plan a meet: nothing is saved until you change the name, date, priority or target class. In the days before a meet, workouts you build drop their volume, use lighter loads in the last two days, and <!-- until next -->give only recovery work<!-- /until --><!-- since next -->stay very light<!-- /since --> on meet day. The easing starts 14 days out: about 80% of the usual volume until a week out, then about 60% with no heavier loads than you have recently planned, then the lightest volume the builder allows at light loads for the last two days. Programs already include their own taper, so it applies to workouts the app builds for you. Once a meet's date has passed, the next meet you listed under **Later meets** takes over: workouts you build taper toward it and the widget counts down to it. The planner itself keeps the passed meet at the top until you clear it. Siri's countdown on iPhone moves on to the later meet too.

:::note[Android]
The Meet Planner on Android is **Pro** as well, and has the same **Taper** section, with the same 14 days and the same three steps.
:::

- **Sinclair**: a score that lets you compare totals across bodyweights.
- **Robi Points**: your total against the world record for your category.

<!-- /until -->
<!-- since next -->

**Prep**

- **Warm-Up**: a guided warm-up, using your own routine if you have written one.

- **Complex Builder** (Pro): chain lifts on one bar and check every transition. See [Build and log a complex](/help/train/complexes/).

**Reference**

- **Exercise Library**: every lift in the app, with demos, cues and a search. It is also on the Train tab. It now has the Bulgarian split squat, which you can load with a bar or dumbbells. It includes hamstring and posterior chain work such as Romanian, dumbbell, single-leg and snatch-grip RDLs, leg curls, Nordic curls and barbell hip thrusts. Leg curls need a leg curl machine, which you can add to your gym in Locker, under My Gyms.
- **Hand Care**: keeping calluses low, looking after your hands while you train, what to do when the skin tears, and when to get it looked at. General care tips, not medical advice.

**Calculate**

- **Training %**: working weights at each percentage of a lift, with the plates to load. A lift you reset under Reset Your Numbers loads from that number, not its old record. Its intensity zones guide has five bands that line up with the rest of the app, including the reps per set in the table above it.
- **Barbell Loader**: shows which plates to put on the bar for a target weight.
- **kg ↔ lb**: converts between the two.
- **1RM Estimator**: estimates your one-rep max from a lighter set.
- **Sinclair**: a score that lets you compare totals across bodyweights.
- **Robi Points**: your total against the world record for your category.

The Sinclair, Robi, total, total goal, weight class, meet attempt, 1RM, plate, barbell weight, warm-up, volume, percentage, percent of max, reps at a percentage, Sinclair equivalent, bodyweight multiple, rep max, training max, average intensity, Sinclair by weight class, back-off sets, Prilepin, ratio and kg to lb calculators are also free on the web, without the app, at [barforgeweightlifting.com/calculators](/calculators/).

**Meet**

- **Meet Day** (Pro): a warm-up room and six-attempt board, with a clock for attempt timing and a check of your attempts against the platform rules. Type your official weigh-in on the setup screen, or change it on the meet screen once you have weighed in: the Sinclair score and the saved meet use that number, not the weight in your profile. The attempt count, the warm-up marker and the clock stay where you left them if you switch tabs or the app closes mid-meet. So does the lift you switched to, on iPhone and on Android, including when you back out to the Tools tab and return. The warm-ups build to your first attempt as it stands on the board, so if you change your opener, the warm-ups and the hold weight change with it. The warm-up card only shows a **Hold** weight while the session is running long and you should repeat a lighter set to mark time, and it never asks for more than the heaviest warm-up you have taken. If you have not taken a warm-up yet, it says **Wait**.

- **Meet Planner** (Pro): counts down to your meets and works your training blocks backward from them. Opening it does not plan a meet: nothing is saved until you change the name, date, priority or target class. In the days before a meet, workouts you build drop their volume, use lighter loads in the last two days, and stay very light on meet day. The easing starts 14 days out: about 80% of the usual volume until a week out, then about 60% with no heavier loads than you have recently planned, then the lightest volume the builder allows at light loads for the last two days. Programs already include their own taper, so it applies to workouts the app builds for you. Once a meet's date has passed, the next meet you listed under **Later meets** takes over: workouts you build taper toward it and the widget counts down to it. The planner itself keeps the passed meet at the top until you clear it. Siri's countdown on iPhone moves on to the later meet too.

:::note[Android]
The Meet Planner on Android is **Pro** as well, and has the same **Taper** section, with the same 14 days and the same three steps.
:::

**Diagnose**

- **Strength Ratios**: compares your lifts against each other to show what is holding you back.

<!-- /since -->

Pro tools show a lock until you subscribe<!-- since 1.5 -->, and a locked screen has a See Pro button that opens the subscription<!-- /since -->.

<!-- since 1.8 -->

## Weight classes and Robi points

Weight classes, and the world records Robi points are scored against, follow the IWF's bodyweight categories of 1 August 2026:

- **Men:** 60, 65, 70, 75, 85, 95, 110 and +110 kg.
- **Women:** 49, 53, 57, 61, 69, 77, 86 and +86 kg.

These are the classes in the **Weight class** pickers on your profile and in the Robi Points tool, and in the Meet Planner's **Target class**.

**A class you saved before.** If your profile or a planned meet names a class the IWF retired (men 71, 79, 88 and 94 kg, women 48, 58 and 63 kg), it stays exactly as you saved it, marked "retired 1 Aug 2026" in the picker. Nothing is changed for you. Pick a current class to replace it. In the Meet Planner, a retired target class shows a note that pacing still uses its limit.

**Robi Points** use the new world records, and the score now matches the IWF's own calculator: your total as a share of the record, raised to the power log2(10). The world-record total is 1000 points, 80% of it is 476.5 and half of it is 100. A line under the points says which class and which record it used.

- Robi scores you against the class on your profile.
- If that class is one the IWF retired, Robi scores against the class your bodyweight puts you in and says so under the picker, until you pick a class there or update your profile. With no bodyweight on your profile it falls back to the lightest class, so set a bodyweight or pick a class.
- Where no athlete has set a record in a class yet, the line says "world standard" instead of "world record". A standard is a published target, not a lift anyone has made.

The **Sinclair** screen names the coefficient set it uses: "2021-2024 IWF coefficients, the latest set confirmed". That is the newest set the app has confirmed.

<!-- /since -->

## Load the bar

1. Open **Barbell Loader**.
2. Type your target weight, or use the stepper.
3. Choose your bar from the **Bar** row of buttons under the target.
4. Read the plate drawing and the per-side list.

The loader uses the plates in your default gym. To change them, go to Locker, then My Gyms. If the target is lighter than the bar, you will see a message saying so.

:::tip
Opening a tool from a workout or a logged set can fill in the weight for you.
:::

On the web, the free [barbell plate calculator](/calculators/barbell-plates/) does the same job.

## Estimate your one-rep max

1. Open **1RM Estimator**.
2. Enter the weight you lifted.
3. Set the number of reps with the stepper (1 to 15).
4. Pick a formula from the **Formula** menu if you want a different one. The estimate and a table of percentages update straight away.
5. To keep the number, choose the lift and tap the button that sets it as your PR. You will be asked to confirm.

Estimates get less reliable as reps go up, so sets of five or fewer give the best guide.

:::note
An estimated PR is only a starting point. It stays your PR, and programs keep loading from it, until you log a heavier single. A lift you make at a meet that is heavier than anything you have actually lifted is still saved as a competition PR, even when the estimate is higher. To let your real lifts take over from an estimate, delete it from the lift's history in the PR Tracker.<!-- since 1.5 --> Saving an estimate is not announced as a new PR: it never shows in the **NEW PR** banner or the **Recent PRs** strip on the Train tab.<!-- /since -->
:::

On the web, try the free [1RM calculator](/calculators/one-rep-max/).

## Strength Ratios in a nutshell

Enter or load your lifts and the screen shows which ratios sit inside a healthy range and which one to work on first. Numbers you type over are treated as "what if", and never count as real records.
