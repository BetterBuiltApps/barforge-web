---
title: "Build a custom weightlifting workout"
description: "Create a one-off workout from a quick check-in, then swap exercises, edit blocks and sets, and start it. Built around how you feel today."
covers:
  - shared/ios/Docs/FEATURES.md#Workout builder (`Train/Builder/`)
  - shared/ios/Docs/FEATURES.md#The Build tab (`App/RootTabView.swift`, `App/CreateWorkoutSheet.swift`)
  - shared/ios/App/Features/Train/Builder/WorkoutBuilderView.swift
  - shared/ios/App/Features/Train/Builder/CheckInSheet.swift
  - shared/ios/App/Features/Train/Builder/ExercisePickerSheet.swift
  - shared/ios/App/Features/Train/Builder/CrucibleCard.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Complex/ComplexSelection.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Builder/WorkoutGenerator.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Builder/WorkoutDraft.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Builder/BlockNeed.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Builder/PyramidScheme.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Builder/RepAwareIntensity.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Builder/GymLimits.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Builder/LabNotes.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Crucible/Signals/CrucibleAthleteSignals.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/builder/WorkoutBuilderScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/session/ExercisePickerSheet.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/CreateWorkoutSheet.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/builder/WorkoutGenerator.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/builder/WorkoutDraft.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/builder/RepAwareIntensity.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/builder/GymLimits.kt
  - shared/ios/App/Features/Train/Builder/BuilderModel.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/builder/BuilderBlockCard.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/builder/BuilderCheckIn.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/builder/BuilderPreviewCards.kt
  - shared/ios/App/App/CreateWorkoutSheet.swift
  - shared/ios/App/Features/Train/Builder/LabNotesCard.swift
  - shared/ios/App/Features/Discovery/DiscoveryRouter.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/discovery/DiscoveryNavigation.kt
verified_for: "1.8"
---

The workout builder is for days when you are not following a program. You answer a few questions about how you feel, the app drafts a session, and you change anything you like before you start.

<video controls playsinline preload="none" poster="/help/videos/v2/C1-poster.webp" width="300" aria-describedby="C1-desc">
  <source src="/help/videos/v2/C1.mp4" type="video/mp4">
  <track kind="captions" src="/help/videos/v2/C1.vtt" srclang="en" label="English" default>
</video>

<p id="C1-desc"><em>Video, 34 seconds, with narration and captions. Energy, sore muscles and time. Sore muscles avoided. Sets and time shown. Light, Normal or Heavy. One set at a time. No program needed.</em></p>

## Start a workout

1. Tap the **Build** button (the plus in the middle of the tab bar).
2. Tap **Build My Workout**.
3. Fill in the check-in: your energy, which muscles are sore, which blocks you want to train, and optionally how much time you have. Sore muscles are filled in from your recent training, so just adjust them.
4. Tap **Load It Up**.

<!-- since 1.8 -->

If you train on your own, the top of the check-in also tells you whether you are rested for a heavy session, or that light work fits today. It is a guideline from your last sessions, your age and Health data if you use it. See [Are you rested for a heavy session?](/help/train/rested-for-heavy/).

<!-- /since -->

If you leave the blocks blank, the app chooses the shape of the session. If you tick blocks, such as Clean & Jerk and Squats, you get exactly those and nothing bolted on.<!-- since 1.5 --> A block you tick is built even when a sore muscle would normally keep it out, such as Core on a day your core is sore, just with less work in it.<!-- /since --><!-- until next --> Your choice is remembered for next time.<!-- /until --><!-- since next --> When you open the check-in, the app has already ticked the blocks your last four weeks say are due, with a line under them saying why, such as "Squats: last trained 5 days ago". It never ticks a block you already trained today, and it leaves out a block a sore muscle rules out or one you have switched Off. Tap a block to add or remove it, or tap Clear to leave them all blank and let the app choose. With no training logged yet, nothing is ticked.<!-- /since -->

<!-- since next -->

If your gym cannot fully build a block you tick, the check-in says so under the blocks as you tick it, for example "No Bench: squats will be substituted." or "will be left out". It is a heads-up and never stops you. A block you tick is also built on meet day, kept very light, instead of being swapped for a recovery session. If your gym or an injury setting rules a ticked block out, a note above the blocks in the draft says so.

<!-- /since -->

<!-- since 1.5 -->

Low energy changes what you get. With the blocks left blank, an energy of 1 turns the day into a short recovery session: some light cardio, core work and one easy power lift. With blocks ticked, you still get those blocks, with fewer sets and lighter top sets.

Tick both Snatch and Clean & Jerk and you get both, snatch first. Tick both Pulls and Squats and the pulls come first, since they match the lifts before them and squats leave the legs spent. One of them is the day's main lift and gets the full load for your energy. The other is built one energy step lighter, so two heavy lifts do not stack.

If an injury you logged rules out the full snatch or clean, a strong day gives you the closest lift your injury allows, such as a power snatch, instead of leaving the lift out.

<!-- /since -->

<!-- since 1.6 -->

## How your recent training shapes the draft

The app looks back over your last four weeks of training.

- **Blocks left blank.** The app still leads with a classic lift, then picks the strength work you have gone longest without, such as squats you last did nine days ago. It compares each block with how often it is usually trained, so a missed squat day counts for more than a missed press day. When it is choosing between the snatch and the clean and jerk, it leans toward the one you have gone longer without.
- **Blocks ticked.** You still get exactly what you ticked. A block you have neglected gets a little more volume, one you already trained today gets a little less, and each block favours a variation you have not done for a week or more.
- **New to the app.** If you have logged less than four weeks, the app says so ("not logged since you started 6 days ago") and does not add volume for a block you have simply not logged yet.
- **Sore muscles.** A sore muscle can keep a block out of a blank check-in, for example sore hamstrings keep pulls out. The note says when that happened.

The "How this session was built" note says why each block is there, for example "Squats: last trained 9 days ago". It only mentions a volume change when the number of sets really changed.

:::note[Android]
The Android app looks at the same four weeks and makes the same choices, with the same wording.
:::

<!-- /since -->

The "Training at" row lets you pick which gym you are in, so the bar, plates and equipment match what you actually have.

<!-- since 1.5 -->

## How heavy the draft goes

The draft follows what is normal in weightlifting: the classic lifts are mostly singles and doubles, and the app never prescribes a classic lift or a squat set above 92% of your record on its own, however the sliders are set. You can still set a higher percentage on an exercise yourself. When those blocks are in the draft, and before the sliders move anything, the day's top work is:

| Energy | Snatch and clean & jerk | Squats |
|---|---|---|
| 5 | a single at 87% | 3 reps at 85% |
| 4 | a double at 82% | 3 reps at 82% |
| 3 | a double at 77% | 3 reps at 78% |
| 1 or 2 | 3 reps at 68% | 3 reps at 70% |

The percentage on the exercise row is the weight you lift: when a snatch single reads 87%, 87% of your snatch is what goes on the bar. The percent stepper under it shows the same work as a set of three, so on a single or a double it reads a few points lower than the row. A set of eight and a set of two are not the same percentage off the same record, so the app starts a longer set lighter than a short one.

If your experience level is Beginner, nothing in a loaded strength block goes above 80%. Pulls and deadlifts are the exception for everyone else: they can be prescribed at or above the lift they help, so they are not held to the 92% line.

**Masters lifters.** If your profile has a date of birth and you are 35 or older, the volume dial on a built workout starts a little lower: 5% for 35 to 44, 10% for 45 to 54, 15% for 55 to 64 and 20% for 65 and over. Your loads and the exercises picked do not change, and you can move the dial back. The note under "How this session was built" says when this applied. With no date of birth in your profile, nothing changes.

**Losing weight fast.** If your logged bodyweight has been dropping by about 1% a week or more, across at least two weeks of weigh-ins, the top loads in a built workout are capped 5% lighter until your weight levels off. This needs at least four weigh-ins in the last four weeks, with one in the last seven days. With fewer, nothing changes. The note names the rate and how many readings it used.

<!-- /since -->

## Sleep and readiness

Sleep only comes in through the readiness check-in at the start of a program session: with **Suggest readiness** on in your health settings, the app on iPhone suggests a level from your sleep and other readings (see [Connect Apple Health or Health Connect](/help/more/health/)). On Android no level is suggested. That check-in belongs to programs, not to Build My Workout.

## Read the draft

The draft shows an estimated time, the total working sets and a list of blocks. A block is one part of the session, such as a lift, squats or accessories. Drag blocks to reorder them.

Cards on this screen explain the draft: what the app adjusted from your history, which weak point a choice addresses, and a "How this session was built" note that says why you are snatching today and what the time limit trimmed.

<!-- since 1.5 -->

Under a weak point, tap a movement listed under In this session to open that exercise. The note describes what the app did when it built the draft, so it stays the same when you edit the draft yourself.

<!-- /since -->

<!-- since next -->

If the draft has nothing to lift, for example because your sore muscles or your gym rule everything out, the note says "No lifting today" and why, instead of leaving a lone run unexplained. A recovery session at energy 1 only mentions light technique work when the draft really contains a snatch or clean and jerk.

<!-- /since -->

<!-- since 1.5 -->

The estimated time includes the warm-up sets the session adds in front of each loaded lift, when warm-up ramps are on in Settings. If you gave a time limit, the app fits the session to it in this order: core comes out first (unless you ticked Core, which always stays), then the cardio it added is shortened or dropped, then accessories and working sets come down, so your main lifts are cut last. If even the shortest version runs over, the note says how long it will take rather than claiming it fits.

If your sessions usually run longer than the estimate, the app fits the draft to the time your sessions really take, or to the time you gave in the check-in. A line that is greyed out is something the app noticed that changed nothing today, for example when the draft already fits your time.

Distances, such as a run, are shown in kilometres or miles to match your kg or lb setting.

<!-- /since -->

## Change exercises

- **Swap:** tap Swap on an exercise<!-- since 1.5 -->. The closest matches from the same kind of lift appear first<!-- /since -->. Movements that need gear you lack are listed apart under **Missing equipment**, and you can pick one anyway<!-- since next -->, or tap Add ... to my gym under it to add the gear<!-- /since -->.<!-- since 1.5 --> The new exercise keeps the sets, and keeps the reps when they are counted the same way. A plank swapped for sit-ups gets the sit-ups' own rep count, and a rowing machine swapped for a run keeps the same number of minutes. Its weight is set for today the way the app would set it, so swapping in a full clean on a technique day does not jump to a near-maximum.<!-- /since --><!-- since next -->
  If the exercise a block would normally use was replaced because your gym lacks the gear, the row says what it stands in for and what is missing, with an Add ... to my gym button that adds the gear to your gym and swaps the original back in. On iPhone a swapped exercise is also marked "(swapped)" on the closed block.<!-- /since -->
- **Add exercise:** use Add exercise at the foot of a block.<!-- since 1.5 --> Its weight follows the same rule as a swap.<!-- /since -->

<!-- since 1.5 -->

- **Remove an exercise:** tap its delete button and confirm.

<!-- /since -->

- **Remove a block:** use Remove block.<!-- since 1.5 --> Emptying a block removes it, and the time it frees is shared among the blocks that are left. Anything you set by hand in the other blocks stays: typed percentages, reps and sets, dumbbell choices, Pyramid switches and the order you dragged the blocks into.<!-- /since -->
- **Add block:** use Add block to bring in a whole new part of the session.

<!-- since 1.5 -->

- **Complexes (Pro):** the exercise list shows complexes beside single lifts under **Complexes**, with **Build a new complex** below them. Pro members may also find the app has put one complex in the classic lift block. See [Build and log a complex](/help/train/complexes/).

<!-- /since -->

## Edit sets and weights

Each exercise has steppers for sets and reps. Percentage work shows a percent of your record for that lift, and effort-based work shows a target effort rating (RPE, a 1-10 scale of how hard a set feels).<!-- since 1.5 --> A cardio piece, such as a row, a bike or a run, has a Minutes stepper instead, from 5 to 60 in steps of 5.<!-- /since --><!-- since 1.5 --> A hold, such as a plank or an L-sit, has a **Time** stepper instead of Reps, from 5 to 600 seconds in steps of 5 and shown as minutes and seconds, for example 0:40. When the exercise is a Pyramid with more than one set, the stepper is called **First hold**. The Reps stepper on a counted lift goes up to 50.<!-- /since -->

Each loaded exercise also has a **Pyramid** switch. When it is on, the sets climb or descend like a ladder instead of repeating one weight. Low-rep work such as doubles and singles holds its reps and ramps the weight.<!-- since 1.6 --> A ladder reads as its sets and reps in full, for example "2 sets · 3, 2 reps" for a set of three followed by a set of two. Sets that all have the same reps still read like "4×2": four sets of two.<!-- /since -->

Sliders for volume and intensity scale the whole session.<!-- since next --> When the dial opens somewhere other than Standard, a line under it also says why, for example **Set automatically for your age group. Slide to change it.** The line goes away once you move the dial.<!-- /since -->

<!-- since 1.5 -->

The Intensity slider runs from 15% lighter to 10% heavier than the draft. It is a position, not a running total: sliding it up and back returns the same numbers, and the weights match what a new draft at that setting would give. It never takes a classic lift or a squat above 92% of your record once its reps are counted (80% for a beginner). That is why a single that starts at 87% stops at 92% even with the slider all the way up.

A percentage you typed moves with the slider from where you typed it, and holds at 95% on the bar (80% for a beginner). A weight you typed above that is never cut just for being touched. Moving the slider back to zero puts every weight back where it started.

If you gave a time limit, the sets it trimmed stay trimmed when you set a block to Light, Normal or Heavy, or move the volume slider. Only what you change grows or shrinks.

The Light, Normal and Heavy buttons and the Volume slider keep to the same 92% cap (80% for a beginner), even though changing the sets also changes how a ladder ends. Going Light and then back to Normal gives a set the percentage it started at, and a percentage you typed above the cap is never cut just because you touched a dial.

:::note[Android]
The Android builder gives the same loads, caps and slider range as the iPhone app, so the same check-in builds the same draft on both.
:::

<!-- /since -->

## Reshuffle

Not keen on the draft? Tap **Reshuffle** for a different set of movements.<!-- since 1.5 --> Anything you have swapped, added or deleted stays as you left it. Only the parts you have not touched change, and sets and reps you typed in are kept.<!-- /since -->

:::tip
Press Save as routine to keep a draft you like. It appears under Routines in My Programs. Percentages are worked out when you start it, so a routine follows your latest records rather than the weights you had when you saved it. To send a routine to a friend, see [Share a workout](/help/train/program-builder/#share-a-workout).

<!-- since 1.5 -->

If you are training around an injury when you start a routine, any movement that loads the hurt area is swapped for a safer relative, or left out when there is none, the same way a new draft would be. "How this session was built" names each change. Your saved routine is not altered, and Swap puts the original movement back if you choose.

<!-- /since -->
:::

## Start

Tap **Send It** to begin. The workout opens in the live session screen, where you log each set.

![A workout draft: four blocks with their share of the session, an Add block button, Volume and Intensity sliders, and the Send It button.](../../../assets/screens/workout-builder.png)

<video controls muted playsinline preload="metadata" poster="/help/videos/build-a-workout-poster.png" width="300" aria-describedby="build-a-workout-desc">
  <source src="/help/videos/build-a-workout.mp4" type="video/mp4">
</video>

<p id="build-a-workout-desc"><em>Video, 12 seconds, no sound: tap Build, choose Build My Workout, answer the check-in and tap Load It Up. The draft opens with its blocks, ready to adjust.</em></p>

:::note
**Settings > Training** has an **Exercise variety** option under Custom Workouts. Focused sticks to a short list of proven lifts, Varied (the default) uses any movement that does the same job, and Wide reaches into lighter technique and position work.
:::
