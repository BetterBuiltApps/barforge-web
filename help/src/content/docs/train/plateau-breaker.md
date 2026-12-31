---
title: "Plateau breaker: restart a stalled lift"
description: When a lift has been tried hard and has not moved, the Train tab can offer a 4-week block for it, and take you back to your program afterward.
covers:
  - shared/ios/Core/Sources/BarforgeCore/Domain/Progression/PlateauRule.swift
  - shared/ios/App/Features/Train/Dashboard/PlateauCard.swift
  - shared/ios/App/Features/Train/Dashboard/DashboardView.swift
  - shared/ios/App/Features/Train/Programs/PlateauStartSheet.swift
  - shared/ios/App/App/PlateauLedger.swift
  - shared/ios/App/Features/Me/TrainingSettingsView.swift
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/progression/PlateauRule.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/PlateauCard.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/programs/PlateauStartSheet.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/TrainingSettingsScreen.kt
verified_for: "1.11"
since: "1.11"
---

If you keep working at a lift and it does not move, the Train tab can show a card: **Your Snatch has stalled**, or the same for another lift. It shows your best set from the last 6 weeks and your best from before that, and offers a 4-week block for the lift. Seeing the card is free. Starting a block from it is **Pro**.

It covers the snatch, clean and jerk, back squat and front squat.

## What counts as stalled

The app compares your last 6 weeks with the 12 weeks before them, using made sets (not warm-ups or complexes) read as an estimated single from the weight, reps and effort. A lift is stalled when all of these are true:

- You have made sets of it in at least 4 different weeks of the last 6, and in at least 4 different weeks of the 12 before.
- Your best of the last 6 weeks is no more than 1% above your best from before.
- It is also not more than 10% below it. A big drop reads as a lighter spell, not a plateau.
- You have not set a new single record on the lift in the last 6 weeks.
- On at least 3 different days in the last 6 weeks you really tried: a made set close to your old best (95% or more), or a miss with at least 85% of it on the bar.
- You are not still climbing back from a layoff on that lift.

If you have reset the lift's max or entered a new current best, only your training since then counts.

## When it stays quiet

With too little training logged, you simply see nothing. The card also stays away when:

- The app has you down as training with a coach.
- You have an active injury that affects the lift.
- Your planned meet is 8 weeks away or less.
- You are running a plateau block, Comeback, or a program built back from a meet date.
- Your program started less than 4 weeks ago, or has 2 weeks or less left.
- You started that lift's block in the last 12 weeks.
- [**Time to test your max?**](/help/train/prs-and-log-book/#when-the-app-suggests-testing-your-max) applies to the lift: you have made every set and your max has stayed flat.
- You tapped **Not Now** for that lift in the last 4 weeks.

You do not need to be running a program to get the offer. Only one lift is offered at a time.

## The block

There are three blocks: **Snatch Plateau Block**, **Clean & Jerk Plateau Block** and **Squat Plateau Block** (for the back or front squat). Each runs 4 weeks, 3 days a week:

1. **Reset:** a lighter week that works on positions.
2. **Build:** more volume, with variations.
3. **Push:** fewer reps, heavier.
4. **Test:** about half the volume and a heavy single by feel.

Weights come from your records, as in any [program](/help/train/programs/). If the app has already lowered a lift's working weight, the block does not lower it a second time.

The blocks are also in the program list, so you can start one without waiting for the card.

## Start a block

1. On the card, tap **See the Block**.
2. Read what it is. **See Every Session** shows each week and day first.
3. Tap **Start Today**, or **Start and Abandon Current** if you are already running a program.

**Starting a block replaces your current program.** The sessions you finished stay in your Log Book.

With Pro, the sheet may also name something [Strength Drivers](/help/train/strength-drivers/) found that is holding the lift back. It does not change the block.

## Go back to your program

After you finish or end a block, the Train tab can ask **Go back to** your old program. Tap **Go Back** and it starts again from the first day of the week you had reached.

- The card is offered for 4 weeks after the block ends.
- It only appears if you have not started another program since, and the old one was still in use when you began the block. A program built back from a meet date is not offered.
- Going back to a Pro program needs Pro.
- **Not Now** on this card dismisses it for that block for good.

## Not now, or turn it off

- **Not Now** hides the offer for that lift for 4 weeks.
- **Stop Suggesting**, in the menu at the top of the card, turns plateau offers off. You can undo it from the message that appears.
- To turn offers off or on later, open **Locker**, **Settings**, then **Training**, and switch **Plateau suggestions**. It is on by default.

The switch stops new offers. It does not remove the card that asks you to go back after a block.

## Without Pro

You see the same finding with your two sets, the name of the block and **See Pro**. The card shows on one day in every 4 weeks for each lift. You can open the block in the program list to read its first week.
