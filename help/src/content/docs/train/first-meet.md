---
title: "First Meet: a program that ends on your meet day"
description: Enter your meet date and run a beginner program that finishes on the day you compete.
covers:
  - weightlifting/data/program_templates/first_meet.json
  - shared/ios/App/Features/Train/Programs/MeetAnchorViews.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/MeetAnchor.swift
  - shared/ios/App/Features/Train/Programs/ProgramDetailView.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/programs/ProgramDetailScreen.kt
verified_for: "1.11"
since: "1.11"
---

First Meet is a beginner program for your first competition: 12 weeks, 3 days a week, ending on your meet day. It is a **Pro** program.

It starts with positions, builds to the full lifts, then practises singles. Week 10 is a practice meet with three rising attempts at each lift, and the last two weeks are lighter so you arrive fresh.

## Start it

1. Tap the **Build** button, then **Start a Program**, and open **First Meet**.
2. Tap **Start This Program**.
3. Under **When is your meet?**, pick the date and, if you like, type a name.
4. Read the line under the date, then tap **Start**.

The date becomes your next meet, so [Meet Planner](/help/compete/meet-planner/) shows it too. If you already had a different meet planned next, or a program running, the sheet says what will change before you start.

## How the date changes the plan

| Your meet is | What happens |
|---|---|
| Less than 6 weeks away | First Meet cannot start. Keep training as you are. |
| Too close for all 12 weeks | You join part-way, so the program still ends on meet day. |
| About 12 weeks away | You start at week 1 within the next few days. |
| Further out, up to 26 weeks | The program is scheduled to start 12 weeks before the meet. |
| More than 26 weeks away | Pick it up again closer to the meet. |

## Meet day

On the day, the **Train** tab shows **Meet day**. Tap **Open Meet Day** to go to [Meet Day](/help/compete/meet-day/). It is not a workout, so you never get a missed session prompt for it. Afterward it counts as done if you logged a meet that day, and as skipped if you did not.

If you miss a session close to the meet, **Reschedule** is unavailable when moving the days would run into meet day. You can still skip or merge it.

## If your meet moves

Change the date in Meet Planner. The program then shows that your meet moved and offers **Re-plan**, which starts a new run that ends on the new date. Sessions you finished stay in your Log Book.
