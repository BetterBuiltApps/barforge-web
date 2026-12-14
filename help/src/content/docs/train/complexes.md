---
title: "Weightlifting complexes: build and log one"
description: "Chain two or more lifts on one bar, check every transition, load it off your weakest part, and log the complex as one set."
covers:
  - weightlifting/docs/COMPLEX_BUILDER.md
  - shared/ios/Docs/FEATURES.md#Complex builder (`Train/Complex/`)
  - weightlifting/ios/App/Features/Train/Complex/ComplexBuilderView.swift
  - weightlifting/ios/App/Features/Train/Complex/ComplexLibraryView.swift
  - weightlifting/ios/App/Features/Train/Complex/ComplexCopy.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Complex/ComplexValidator.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Complex/ComplexLoading.swift
  - weightlifting/ios/App/Features/Train/Complex/ComplexDemoView.swift
  - weightlifting/android/flavor/main/java/com/betterbuiltapps/liftinglab/features/train/complex/ComplexBuilderScreen.kt
  - weightlifting/android/flavor/main/java/com/betterbuiltapps/liftinglab/features/train/complex/ExerciseComplexesCard.kt
  - weightlifting/ios/App/Features/Train/Complex/ExerciseComplexesCard.swift
  - weightlifting/android/flavor/main/java/com/betterbuiltapps/liftinglab/features/train/complex/ComplexLibraryScreen.kt
  - shared/ios/Core/Sources/BarforgeCore/Domain/Complex/ComplexSelection.swift
verified_for: "1.8"
since: "1.5"
---

A complex is two or more lifts done back to back without putting the bar down, such as a clean, two front squats and a jerk. It is logged as one set.

Building and editing complexes is **Pro**. Without Pro you can open any complex and read it, and any complex already in your workouts or programs stays free to run and log.

## Where to find complexes

- **Tools tab**: the **Complex Builder** tile under Prep.
- **My Programs**: the **Complexes** row.
- **Exercise library**: the **Complexes** chip, or **Use in a complex** on any lift's page. Each lift's page also lists **Complexes with this lift**.

The **Complex Builder** tile and the **Complexes** row open the same list: **Yours** and eight **Starters**. The **Complexes** chip shows the starters, with a link to that full list, and **Use in a complex** opens the builder with that lift already in it. Open a starter to see how the bar gets from each lift to the next, then save your own copy.

## Build a complex (Pro)

1. Tap **New complex**.
2. Under **Lifts, in order**, tap **Add a movement** for each lift, in the order you will do them. Lifts that start where the bar already is are listed first.
3. Set the reps for each lift (one to five), and the **Rounds**: how many times through before the bar goes down (one to three). Drag to reorder (on Android, use the up and down arrows).
4. Read the note between each pair of lifts. It says how the bar gets there, such as **Stay there** or **Lower to the rack**. If it says **Can't get there**, the bar would have to be put down, and the note says what to add first.
5. Check **Loading** (see below).
6. Give it a name, then tap **Save to library** to keep it, or **Add to workout** when you opened the builder from a workout.

You can add a lift whose transition does not work yet and fix the order after. Saving waits until every gap works.

If you edit a complex you have archived, saving keeps your changes but it stays archived, and the app says so. Restore it from the library to use it again.

## How the weight is chosen

One bar means one weight, so it has to suit the hardest part. Under **Loading**, the app shows what your records support for each part on its own and names the **limiter**: the part your records support least. Doing the lifts in a row costs more, so start below the lowest.

The prescription is a percentage of the limiter (75% to start) unless you pick another part. You see today's weight, and a warning if it is above what your records support for any part. A lift with no record is named, because it cannot be checked.

## Add a complex to a workout

In the workout builder, Program Builder, or a session's swap and add lists, complexes sit beside single movements under a **Complexes** heading, with **Build a new complex** below them. Without Pro they show a lock.

For Pro members, the daily workout builder may put one complex in the classic lift block on its own, at any energy level from 1 to 5 unless your exercise variety is set to Focused. On most days it does, about 7 in 10 for an eligible athlete, and never more than one in a session. If your weak points point to a single lift, the single lift is the more likely choice, and if they point only to a complex, the complex is chosen. Beginners and Free plans do not get one. **How this session was built** says why.

:::note[Android]
In Program Builder on Android, an exercise row also offers **Make it a complex**, which opens the builder with that lift already in it, and a day offers **Add complex**.
:::

## Log a complex

The set card lists the parts in order, with one weight and one rest. Warm-ups are one round of the same complex at each lighter weight.<!-- since 1.6 --> Because each round is already several lifts, a complex gets one warm-up fewer than a single lift with the same number of sets.<!-- /since -->

<!-- until next -->

To see how the complex goes, tap the picture button at the top of the session, or the info button on the exercise. You get every lift in order, each with its demo, reps and a couple of cues, and a link to that lift's own page. Tap **Step through the sequence** to see one lift at a time, with **Back** and **Next**.

<!-- /until -->

<!-- since next -->

To see how the complex goes, tap the graduation cap button at the top of the session, or the info button on the exercise. You get every lift in order, each with its demo, reps and a couple of cues, and a link to that lift's own page. Tap **Step through the sequence** to see one lift at a time, with **Back** and **Next**.

<!-- /since -->

1. Tap **Made** if you finished every part.
2. If you miss, the app asks **Where did it go?** Tap the lift where it went wrong. You can then tag what happened on that lift, as with any miss.

Complexes cannot be filmed yet, because Bar Trace reads one lift per clip.

<!-- since next -->

A complex's weight is never filled in from the history of a single lift in it, because the hardest part of the complex limits it.

<!-- /since -->

## Records

A complex never changes your PRs, rep records or training maxes, because the weight was chosen to suit its weakest part. Each complex keeps its own best instead, shown in your complex list, on the pages of its lifts and in the session's detail.

To keep a complex you did in a past session, open the session in the Log Book and tap **Save as complex** (**Pro**). The button shows only while that complex is not already in your library.
