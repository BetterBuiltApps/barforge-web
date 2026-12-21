---
title: Log Book
description: Find every session you have trained, view it as a list or calendar, and print, share or export it.
covers:
  - shared/ios/App/Features/Train/History/LogBookView.swift
  - shared/ios/App/Features/Train/History/SessionDetailView.swift
  - shared/ios/App/Features/Train/History/TrainingDayHealthLoader.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/logbook/TrainingDayHealthLoader.kt
  - shared/ios/App/Features/Train/Sharing/ExportMenu.swift
  - shared/ios/App/Features/Train/History/TrainingCSVExporter.swift
  - shared/ios/App/Features/Train/History/StatsCSVExporter.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/logbook/LogBookScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/logbook/LogBookDataMenu.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/logbook/SessionDetailScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/session/FinishShareSheet.kt
verified_for: "1.8"
since: "1.8"
---

The Log Book holds every workout you have done, newest first, grouped by month, with the reflections you have written. It is free.

## Open it

Open **Train** and tap **Log Book** in the row of links under today's workout.

## Look back

- Use the **List** and **Calendar** switch at the top to see your sessions as a list or on a calendar.
- Tap a session to see its sets, notes and clips.<!-- since next --> Switch from **Details** to **Page** to see it as a [notebook page](/help/train/notebook-page/).<!-- /since -->
- Tap **Trends** for <!-- until next -->your reflection ratings, sleep and nutrition per session, and [readiness outcomes](/help/train/readiness/)<!-- /until --><!-- since next -->any reflection ratings that are slipping, and how your tired days compare with fresh ones (see [readiness outcomes](/help/train/readiness/))<!-- /since -->.
- Tap the pencil to **Write a reflection**.

There is no search box in the Log Book. To find an old session, scroll by month or use the calendar.

<!-- since next -->

<!-- since next -->

**Trends** also has a **Bodyweight** card: your latest weight, the change per week and a chart over 1 month, 3 months or 1 year. It uses the weights you typed, meet weigh-ins and, with **Sync bodyweight** on, your weigh-ins from Apple Health or Health Connect.

<!-- /since -->

## Body weight and sleep

The list and each session can show a line such as **Body weight 82.4kg · Sleep 7h 12m**, read from Apple Health (Health Connect on Android). Readings that other apps and devices write there count too.

- **Body weight** is the last weigh-in recorded on that training day. It needs **Sync bodyweight** turned on.
- **Sleep** is the night that ended that day. It needs **Suggest readiness** turned on.

Turn both switches on to see both (see [Connect Apple Health or Health Connect](/help/more/health/)). A day with no reading shows nothing. The app reads these when you open the screen and does not save them.

:::note[Android]
The Log Book only reads the last 30 days from Health Connect, so older sessions show no body weight or sleep.
:::

<!-- /since -->

## Print, share or save a session

1. Touch and hold a session in the list, then tap **Print, Export, or Share…**. Inside a session, use the share button at the top.
2. Choose **Print Workout**, **Save as PDF** or **Send as Text**. **Send to Your Coach** sends the session as a file your coach can open.

## Export everything

Tap the share button at the top of the Log Book, then choose:

- **Export All History (CSV)**: every session as a spreadsheet file.
- **Export PRs, Stats & History (CSV)**: your PRs, a summary of each lift and the history.<!-- since next --> If you have rep records, such as a 2RM or 3RM, they come as a fourth file.<!-- /since -->

Export only appears when there is something to export. The same menu has **Import Velocity Data (CSV)…**, which is **Pro**. To bring in an old log instead, see [Import your history](/help/more/import-history/).

## Delete a session

Touch and hold it and choose **Delete Workout**.

:::note[Android]
The Log Book is on the Train screen as **Log Book**. Touch and hold a session and choose **Print, Export, or Share…**. The share icon at the top of the Log Book is **Export or import training data**, with the same two export rows. The same Print, PDF and text options are in a session's menu.
:::
