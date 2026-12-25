---
title: "Weightlifting PR tracker and Log Book"
description: "See whether you are getting stronger, how personal records are saved, how to review past sessions, and how to import bar-speed data."
covers:
  - shared/ios/Docs/FEATURES.md#PR tracker (`Train/PRTracker/`)
  - shared/ios/Docs/FEATURES.md#Log Book (`Train/History/`)
  - shared/ios/Docs/FEATURES.md#VBT import (`Train/History/VBTImport/`)
  - shared/ios/App/Features/Train/PRTracker/PRTrackerView.swift
  - shared/ios/App/Features/Train/PRTracker/LiftHistoryView.swift
  - shared/ios/App/Features/Train/PRTracker/TopWeightCard.swift
  - shared/ios/App/Features/Train/PRTracker/LoadVelocityCard.swift
  - shared/ios/App/Features/Train/ExerciseLibrary/ExerciseHistoryView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/HeavyDays.swift
  - shared/ios/App/Features/Train/History/LogBookView.swift
  - shared/ios/App/Features/Train/History/SessionDetailView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/RecentWin.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Complex/ComplexHistory.swift
  - shared/ios/App/App/SessionDeletion.swift
  - shared/ios/App/Features/Train/History/VBTImport/VBTImporter.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/prtracker/PRTrackerScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/logbook/LogBookScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/interop/vbt/VBTImportScreen.kt
  - shared/ios/Core/Sources/BarforgeCore/Domain/LoadVelocityProfile.swift
  - shared/ios/App/Features/Train/Dashboard/StrengthTrendTile.swift
  - shared/ios/App/Features/Train/PRTracker/StrengthTrendChart.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Progression/StrengthTrend.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Progression/StrengthTrendDisplay.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/PRRules.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/prtracker/PRTrackerViewModel.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/StrengthTrendTile.kt
  - shared/ios/App/Features/Train/Sharing/ExportMenu.swift
  - shared/ios/App/Features/Me/Progress/TopLiftsShareCard.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/TopLiftsCard.swift
  - shared/ios/App/Features/Tools/OneRMView.swift
  - shared/ios/App/Features/Train/PRTracker/MaxForecastCard.swift
  - shared/ios/App/Features/Train/PRTracker/PRReadinessCard.swift
  - shared/ios/App/Features/Train/PRTracker/PRReadinessFeed.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Progression/MaxForecast.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Progression/PRReadiness.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/prtracker/LiftHistoryScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/prtracker/LiftHistoryViewModel.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/prtracker/MaxForecastCard.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/prtracker/PRReadinessCard.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/prtracker/PRReadinessFeed.kt
verified_for: "1.8"
---

The PR Tracker holds your records. The Log Book holds everything you have trained.

<video controls playsinline preload="none" poster="/help/videos/v2/G1-poster.webp" width="300" aria-describedby="G1-desc">
  <source src="/help/videos/v2/G1.mp4" type="video/mp4">
  <track kind="captions" src="/help/videos/v2/G1.vtt" srclang="en" label="English" default>
</video>

<p id="G1-desc"><em>Video, 18 seconds, with narration and captions. Snatch plus clean and jerk. Primary and secondary lifts. Your current best, over time.</em></p>

## The PR Tracker

The tracker shows<!-- since 1.5 --> your strength trend,<!-- /since --> your Total (calculated for you), your main lifts, your secondary lifts, and a history for each lift<!-- until next --> with a progress line<!-- /until -->. A summary of your strength ratios links to the full ratios screen.

To add a record by hand, use the new PR button, enter the weight, and set the reps. One rep is a 1RM (the heaviest single you can lift).

<!-- since next -->

At the top of the tracker, the **Strength** box shows your trend for the last 12 weeks as a big number. The line on each lift's row follows the heaviest weight you made each week over the last 12 weeks, so a stalled lift stands out. It appears once three of those weeks have a made set, and it is left out at the largest text sizes. When one of your ratios is out of range, a **Biggest gap** box under **Coaching Ratios** shows it beside its target.

<!-- /since -->

<!-- since 1.5 -->

## Are you getting stronger?

You do not need to test a 1RM to see progress. The **Strength** tile on the Train tab, just under the start of your workout, shows your overall trend over the last 12 weeks, such as **+6% getting stronger**, **holding steady** or **down a little**. Tap it to open the PR Tracker. To see what is going along with the trend, tap **What's moving your lifts** on the tile. See [See what is moving your lifts](/help/train/strength-drivers/).

The trend comes from your best sets of 1 to 5 reps (or 6 reps rated RPE 8 or more) in the snatch, clean and jerk, front squat, back squat and strict press. The app estimates the single each of those sets suggests and follows the best one for each lift, week by week. Warm-ups, misses, complexes and dumbbell work are left out. Each lift is compared with its own first week in that period, and the trend is the average across your lifts. A lift counts at its best from the last four weeks, so one light or deload week does not read as lost strength. A lift joins the trend once you have trained it in two different weeks, and it is left out if you have not trained it in the last four weeks. If your first week in the period was unusually light for a lift, its gain will look bigger than it is. The result is an estimate, and it is never saved as a record.

It needs a few weeks of training before it shows a number. Until then, and whenever you have not trained any of those lifts in the last four weeks, the tile says **Log a few more sets to see your trend.**
<!-- /since -->

<!-- since next -->

On the tile the figure sits in a box marked **12 weeks**. When the app has one thing for you to work on, a **Fix next** box sits beside it.

<!-- /since -->


<!-- since 1.8 -->

The trend, your training max and the estimated 1RM in exercise history all read your sets the same way, and they use the effort you log. A set of 1 to 5 reps counts, and so does a set of 6 reps when you rated it RPE 8 or more. A hard set of 6 reps or fewer rated RPE 8 or more counts for what your effort says you had left in the tank, so 100 kg for 5 at RPE 8 reads as about 120 kg, not the 117 kg that reps alone suggest. A set of 1 to 5 reps without a hard rating is read by its reps. A set of 6 reps rated below RPE 8 or not rated, a set of 7 or more reps, a miss and a warm-up never count. You can log effort in half points (7.5, 8.5 and 9.5) as well as whole ones. See [Log a weightlifting session](/help/train/log-a-session/).

In a lift's exercise history, a day's **Est. 1RM** is the best estimate from that day's qualifying sets, and the **Est. 1RM** chart plots it. A day with no qualifying set, such as a day of sets of 8, shows no estimate at all, rather than a number that means little.

<!-- /since -->

<!-- until next -->

To open a lift's history, tap **Full training history** on its PR Tracker page (it appears once the lift has two records). The chart plots **Top set**, **Est. 1RM** or **Volume**, over 3M, 6M, 1Y or All.

<!-- /until -->

<!-- since next -->

The snatch, the clean and jerk and their close variations show no estimated 1RM in exercise history: they usually fail at the turnover, so a double or triple says little about your single.

To open a lift's history, tap **Full training history** on its PR Tracker page. The chart plots **Top set**, **Est. 1RM** (not for the lifts above) or **Lifts at 70%+**, the reps you made at 70% or more of your max in each session. Choose 3 months, 6 months, 1 year or all.

<!-- /since -->

<!-- since next -->

## Missed weights and lifts with no max

If you miss the same weight three times, the app stops asking for it and brings the load down. It asks for that weight again once you have made 95% of it.

If you have never entered a max for a lift, the app remembers the best your training has shown, so the weights do not drift down while you make your sets. On the **Strength** tile, a drop of 10% or more reads **well down**.

<!-- /since -->

<!-- since next -->

## When the app suggests testing your max

Your program weights are worked out from your max. If you only ever do the sets you are given, that max stops rising, and so do your weights. When that happens, a card on the Train tab asks, for example, **Time to test your Back Squat?**

It appears when all of these are true for a lift:

- You have made every set, with all the reps, for the last 4 weeks, over at least 3 training days.
- You were already training the lift before those 4 weeks.
- The weights have not gone up in that time.
- You have not entered or reset a max for it, or lifted a heavy single, in that time.

Next session, work up to a heavy single. If you already know your max, tap **Enter a Max** and type it in.

- **Not Now** hides the card for that lift for 8 weeks.
- **Don't Ask Again** turns these cards off for every lift. Tap **Undo** right away if you did not mean to.

The card is for self-coached athletes. If you have a coach, it does not appear.

<!-- /since -->
<!-- until next -->

At the top of the PR Tracker, the **Strength** chart shows the same trend larger. Choose **12 weeks**, **6 months** or **All** under it.

<!-- /until -->

<!-- since 1.5 -->

If a lift has no 1RM yet, its row shows your best rep record instead, such as **2RM 117.5 kg**, with **Best set of 2** and the date under the name. It is labelled with its reps so it is never mistaken for a single, and it does not count toward your Total. A lift with no records at all shows a dash and **No records yet**.

<!-- /since -->

## How records are saved

Your 1RM is always a single. When you make a heavier set during a session, the app notices and celebrates it.

<!-- since 1.5 -->

The **Recent PRs** strip on the Train tab shows record singles, each heavier than every earlier single on file for that lift. If you add an older or lighter single by hand, it goes into the lift's history but is not celebrated and does not appear as a recent PR. A rep record that is celebrated (see below) gets the **New PR!** banner, with its rep count beside the lift's name, but is not listed in Recent PRs. A 1RM you save from the **1RM Estimator** counts as your best on file: it can appear in Recent PRs, and a single you lift in a session is only recorded and celebrated once it beats it. The **NEW PR** card on the Train tab leaves estimates out.

A record follows the set that earned it. If you step back to a set you just logged and correct the weight or the reps, or log it again as a miss, the record the session saved for it is corrected or removed to match. A record from an earlier session, or one you added by hand, is never touched. A corrected record is dated from the moment you made the correction, so it stays matched to its set.

A heavier set of 2 to 5 reps is saved as a **rep record**, such as a 2RM or 3RM. Rep records appear under **Rep records** on the lift's history. They never change your 1RM, your Total, or the weights the app prescribes.

You do not need a 1RM on file for rep records. Any set of 2 to 5 reps that is heavier than your best for those reps is saved. Whether it is also celebrated depends on whether the lift has a 1RM:

- **With a 1RM on file**, a rep record is celebrated only when it is close to your max: a weight that would leave you about one rep short of failure, which for a double is about 94% of your 1RM. An ordinary working double or triple is saved quietly, even when it beats your best from an earlier session.
- **With no 1RM yet**, the first set at a rep count is saved quietly as your starting point. After that, beating your best from an earlier session is celebrated. Beating a set from earlier in the same workout is saved quietly, so a session of climbing doubles is not one celebration after another.

Because quiet records are saved too, your lift history and the rep records export list more sets than before.

<!-- /since -->

:::note
If you reset your numbers in Settings, the board and Total still show your true records. Strength ratios use your current strength, and a line at the top tells you when a reset is active.
:::

<!-- since 1.5 -->

A lift done inside a complex never counts as a record for that lift, because the weight was chosen to suit the complex's weakest part. Each complex keeps its own **Complex best** instead. A session's detail shows it, along with **Save as complex** to keep that complex in your library. See [Build and log a complex](/help/train/complexes/).

<!-- /since -->

<!-- until next -->

## Make rate

Each lift's history includes **Make rate by intensity**. It shows one bar for each weight band you have attempted (as a share of your best), with the share you made and the number of sets. Bands with fewer than five sets are drawn faint, because a few sets say little. The headline names the heaviest band you make at least four times in five.

Below it you may see **Effort at the same weight**, which shows whether the same loads are feeling harder or easier lately, and **Load and bar speed**, which plots how fast the bar moves at each weight. It only comments on your last session when the line is a good fit and your weights sit inside the range it covers, so a PR heavier than anything on the line is not called slow. Camera peak speed is a rough measure, so a slow day there is a hint, not proof of fatigue.

<!-- /until -->

<!-- since next -->

## Top weight each day

Tap a lift in the PR Tracker to see how close to your best you have been training it. The chart covers the last 12 weeks, with one dot for each day you trained the lift, at the heaviest weight you attempted: a filled dot for a make and a hollow ring for a miss. A solid line shows your best at the time, and a dashed line sits at 90% of it. Press and hold the chart to read one day.

Above the chart, boxes sum it up:

- **Last 90%+**: how long ago you last worked at 90% of your best or more.
- **Heavy days**: how many days in the last 4 weeks reached it.
- **Made**: the share of your sets at 90% or more that you made in the last 4 weeks. It appears when there is at least one.

When two or more of those heavy sets were missed in the last 4 weeks and all carry the same miss tag, a line names the tag. Tap it to open that fault.

The chart needs three training days of the lift and a best on file. Only barbell work sets count, so warm-ups, dumbbell sets and complexes are left out.

## Load and bar speed

Below it, **Load and bar speed** compares your last session with your own bar speed at similar weights, from imported velocity data or from Bar Trace videos, whichever has more points. It needs at least three different weights. When the pattern is clear enough, a **Last session** box shows how much faster or slower you were, with a chart under it. Otherwise it shows a sentence instead. Camera peak speed is a rough measure, so one slow day there is a hint, not proof of fatigue.

Tables under charts show your latest 8 entries. Tap **Show all** for the rest.

<!-- /since -->

<!-- since 1.11 -->

## Ready for a PR today? (Pro)

Tap a lift in the PR Tracker. The **Ready for a PR today?** card reads your own log and says one of four things, with its reasons:

- **Looks like a good day to try.** Nothing below stands in the way.
- **Could go either way.** You checked in as tired, you have not made a set at 90% or more of your best in the last three weeks, you made under 60% of at least four such sets in the last four weeks, or you have logged no training in the last week.
- **Not today.** An active injury limit affects the lift, you already set a best in it today, you have missed two or more sets at 90% or more today, you checked in as smoked, your last hard session was too recent, or your next meet is 14 days away or less (the days generated workouts ease off).
- **Can't tell yet.** The lift has no best, you reset it, or there is not enough recent training to go on.

On a good day, or when it could go either way, the card also shows the next step up: the first whole kilo above your best, or the next 2.5 lb step in pounds (one more step when that would add under 0.25 kg).

**About 6 in 10** comes from your own logged singles: tries at a weight above your best at the time, by no more than 4% or one next step (whichever is more), made or missed, over the last two years. It appears once there are at least eight, and it allows for the small number of tries, so it never reads 0 or 10 in 10. With fewer, the card gives the counts and no odds. A record you typed in by hand is not a logged try.

Your warm-ups get the last word: if they feel slow, save it for another day. If your profile says you are under 18, only go for a max with a coach watching. On the back squat and front squat, use a spotter or safety pins.

The card is for self-coached athletes. If you have a coach, or you use the app as a coach, it does not appear. It never sends a notification.

## Where your max is heading (Pro)

**Where your max is heading**, on the same lift page, shows a range and a rough date, such as early March, if you keep going as you have been. It is a range because progress rarely runs in a straight line, and the low end assumes yours slows down. It is an estimate, not a promise.

It reads your made barbell work sets from the last 16 weeks (up to 5 reps, or 6 rated RPE 8 or more) that were heavy for you: singles at 94% or more of your best at the time for the snatch, clean and jerk and their close variations, and sets estimated at 90% or more for squats, pulls and presses. It takes the best of each week, looks no more than 12 weeks ahead (never further than your data goes back), and never more than 5% above your best.

Often the card gives one sentence and no number:

- You need six weeks with a heavy set of the lift, spread over at least seven weeks. A gap of more than four weeks starts the count again.
- There has been no heavy set in the last two weeks.
- Your heavy sets go up and down too much, or are not moving past your old best.
- You are still climbing back toward your best and have not passed it.
- You reset the lift, or it has no best yet.

Assistance work and lifts with no load have no forecast card. The forecast is never saved as a record, and it never changes your program, your weights or your scores.

Both cards are Pro. Without Pro, one locked card stands in for them. Your records, charts and history stay free.

<!-- /since -->

<!-- until next -->

## Your year of training and your top lifts

Your year of training is on the **Gains** screen, not the PR Tracker. Open **Locker** and tap the level strip (or tap the **Gains** tile on the Train tab). Under **Share your top lifts** and your streak, the **Consistency** card shows the last 12 months as a calendar, one small square for each day and one column for each week. A day you trained is shaded, darker the more working sets you did that day, and an untrained day stays plain. Above it a line counts your training days and how many of the last 53 weeks you were active in, for example "Active in 31 of 53 weeks". A day counts once you attempted any set; warm-up sets do not make its square darker, and the squares are a picture, so nothing opens when you tap one. For a day's detail, use the Log Book.

<!-- /until -->

<!-- since next -->

## Share your top lifts

<!-- /since -->

<!-- since 1.8 -->

To share your best lifts, tap **Share your top lifts** at the top of Gains. It makes a square card titled **TOP LIFTS** with your current record for each of the snatch, clean and jerk, front squat, back squat and strict press that you have one for, your **Total** when you have both classic lifts, and, when your bodyweight is on file, your Sinclair score with the bodyweight it was scored at. It carries the date and the Barforge name, with no photo and no name of yours. The share sheet opens to send it. With no record yet, the row reads **Log a 1RM to share your top lifts.**

<!-- /since -->

<!-- until next -->

:::note[Android]
Android has the same **Consistency** card and the same **Share your top lifts** row on Gains.
:::

<!-- /until -->

<!-- since next -->

:::note[Android]
Android has the same **Share your top lifts** row on Gains.
:::

<!-- /since -->

## The Log Book

The Log Book is a newest-first timeline grouped by month. It holds your sessions and your written reflections.

<!-- since next -->

A session can also show that day's body weight and the previous night's sleep from Apple Health or Health Connect. See [Log Book](/help/train/log-book/#body-weight-and-sleep).

<!-- /since -->

- Tap a session to see summary numbers and every set grouped by exercise. Filmed sets link to their bar path. Warm-up sets stay in the list, labelled in words such as **Warm-up 2**, so you can read back how you worked up to the bar.
- Switch between **List** and **Calendar** to see trained days in a month view.
- Use the notes button to write a reflection. After 28 days the app suggests taking stock.
- To delete a workout, press and hold its row, or use the menu on its detail screen. You are asked to confirm. A PR you set in that session, your Apple Health workout (Health Connect on Android) and any bar-path clip are kept.<!-- since 1.5 --> If the workout belonged to a program, that day goes back on your schedule so you can train or skip it. If it was the last day of a finished program, the program opens again to take it.<!-- /since -->

:::note[Android]
Press and hold works the same on Android: the menu on a Log Book row offers share and export, and Delete Workout.
:::

<!-- since 1.8 -->

### Share a finished workout

When you finish a session, tap **Share Workout** on the finish screen. Later you can do the same from the Log Book: press and hold the workout's row and choose **Print, Export, or Share...**, or open the workout and tap the share button at the top right. Choose:

- **Send as Text** to send a plain message with the workout title and date, each exercise with its sets, your stats, any new PRs and your note, ending with a "via" line naming the app.
- **Save as PDF** to save or send a printed-style page of the same workout.
- **Print Workout**, when your device can print.



:::note[Android]
Android offers the same **Send as Text**, **Save as PDF** and **Print Workout**: from the finish screen's **Share Workout** sheet, from the menu on a Log Book row (press and hold), or from the share button on the workout.
:::

<!-- /since -->
<!-- since 1.5 -->


Use the menu at the top to export your history, or your PRs, stats and history, as CSV files.

<!-- /since -->

![The Log Book: a List and Calendar switch, a Trends row, and your sessions newest first with sets completed, time and total weight.](../../../assets/screens/log-book.png)

## Import bar-speed data (Pro)

If you use a separate bar-speed device, you can bring its CSV file in.

1. Open the Log Book and tap the <!-- since 1.5 -->export and <!-- /since -->import menu.
2. Tap **Import Velocity Data (CSV)**.
3. Choose the file.

If the app does not recognize the layout, it asks you to match each column to what it holds (such as weight or speed), choose units, and check a preview before importing.

<!-- since 1.5 -->

A date given as a plain number is accepted only if it falls between the years 2000 and 2100. Anything else, such as a column of other large numbers, is reported as a date the app could not read, and those rows import without a time, as standalone readings instead of being matched to a logged set.

Units printed in the column headings, such as "Mean Velocity (cm/s)" or "Weight (lb)", are always used, and speeds in m/s, cm/s and mm/s are all converted. A rep that would still read faster than 5 m/s is skipped with a note to check the speed unit, because no bar moves that fast.

The import also refuses values that cannot be real, and says so in its notes instead of saving them:

- **A date or time that does not exist**, such as 30 February or 24:00, is reported as a date the app could not read. The rep is saved without a time, the same as any other unreadable date.
- **A speed of zero or below.** Some devices write the lowering of the bar as a negative speed, and a missed rep as 0. Neither is a lift speed, so that cell is treated as empty. A row left with no speed is skipped, with a note giving its row number.
- **A weight of zero or below, or above 1,000 kg.** The weight is left off with a note, and the rep is still saved.

<!-- /since -->
