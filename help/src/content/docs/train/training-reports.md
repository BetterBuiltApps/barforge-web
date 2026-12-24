---
title: "Training reports"
description: A monthly report, an 8-week technique report and a book of your year, made from your log, ready to share or print.
covers:
  - shared/ios/Core/Sources/BarforgeCore/Domain/Reports/TechniqueReport.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Reports/MonthlyReport.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Reports/CoachingBook.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Reports/FaultChecks.swift
  - shared/ios/App/Features/Me/Reports/TrainingReportsView.swift
  - shared/ios/App/Features/Me/Reports/ReportView.swift
  - shared/ios/App/Features/Me/MeHubView.swift
  - weightlifting/ios/App/Features/Train/Coaching/TechniqueDoctorView.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/reports/TrainingReportsScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/reports/ReportScreen.kt
verified_for: "next"
since: "next"
---

Training reports turn your log into pages you can keep, show a coach or print. There are three: a **monthly report**, an **8-week technique report** and a **coaching book** of one year. They are **Pro**. Without Pro you see a lock, and nothing is worked out.

The reports are made on your phone from your log. Nothing is sent anywhere, and no report is saved in the app: it is made again each time you open it.

## Open them

- Open **Locker** and tap **Training reports**. The list has **Technique, last 8 weeks**, your recent months and your coaching books.
- For the technique report only, open **Technique Doctor** and tap **8-week report**, under your diagnosis.

Open a report, then use **Share PDF** or **Print** at the top.

## Technique, last 8 weeks

The report compares the first 4 weeks with the last 4, ending today.

**How a fault is counted.** A fault is counted only on a filmed lift where the app could have seen it. If a clip cannot show a fault, it counts neither for nor against you. Counts are written plainly, such as 6 of 10. The same set filmed twice counts once. A clean and jerk is checked as a clean only: the jerk is not judged, and neither is catch height. Squats are not counted.

- **Shrank**, **Grew** and **No clear change** need at least 8 filmed lifts, on at least 3 different days, in each 4 weeks.
- A fault has to move by at least 10 points, and by more than chance would explain, to count as shrunk or grown.
- **Too early to say** means there are not yet 8 lifts on 3 days in each half. You see how often the fault was seen, and no direction.
- With fewer than 8 readable filmed lifts in the 8 weeks, the report says how many it has read and counts no faults yet.

Misses you tagged are listed with a simple count. They never change whether a fault shrank or grew. A clip the app cannot read is counted and named as unreadable. Heavier lifts tend to show more faults, so compare weeks with similar loads.

## Monthly report

Any of your last 12 months with at least one finished workout is in the list, and the current month is marked **so far**. It shows:

- Sessions, training days, lifts, total lifted and new PRs.
- Your new PRs. A first record for a lift is listed as a first record, not a new PR, and calculator estimates never count.
- Your most trained lifts, up to six, with sets and the heaviest you made.
- Technique for the 8 weeks ending with the month, when there are filmed lifts to read.

From 4 workouts in a month you also get a week by week table and, for lifts with 10 or more attempts, how many you made. Numbers for the month before appear beside yours only when both months are over and each has at least 4 workouts.

## Coaching book

The book covers one calendar year, past or current. It opens once that year has **8 finished workouts**. It has a cover, a contents page and chapters for your year, month by month, records, lift by lift, technique, what to work on next, each month with 4 or more workouts, and a page of ruled lines for your own notes. A chapter with nothing to show is left out. In the technique chapter the year is split into January to June and July to December, under the same rules as the 8-week report.

## What is left out

People hand these pages to coaches, so they never include injuries or pain, check-ins, sleep or health data, bodyweight or weight class, Sinclair or DOTS, or your session notes and reflections. Your profile name is printed on the monthly report and the book, if you have set one.

## Printing and sharing

The PDF is set up for A4 paper. On US Letter, choose the fit to page or scale option in the print screen so nothing is cut off.

:::note[Android]
The reports work the same on Android, with the same rules and the same words.
:::
