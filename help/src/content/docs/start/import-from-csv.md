---
title: "Import a CSV, Hevy or Strong workout history"
description: "Bring past sessions into your log from the app's own export, Hevy, Strong or a spreadsheet, after a review that saves nothing until you confirm."
covers:
  - shared/ios/App/Features/Me/DataPrivacySettingsView.swift
  - shared/ios/App/Features/Me/HistoryImportView.swift
  - shared/ios/App/Features/Me/HistoryImporter.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Import/HistoryImport.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Import/ExerciseNameAliases.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/interop/history/HistoryImportScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/SettingsScreen.kt
  - shared/ios/Core/Sources/BarforgeCore/Domain/Import/ExerciseNameMatcher.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/interop/history/HistoryImporter.kt
verified_for: "1.8"
since: "1.5"
---

<!-- since 1.6 -->

The importer also reads your own spreadsheet, with a template, shorthand like 80x2x3, name matching and undo. For those, read [Import your training history](/help/start/import-your-history/). This page covers CSV files from Hevy, Strong and a Barforge Weightlifting export.

<!-- /since -->

If you kept your training in a spreadsheet or another app, you can bring it into your log. Importing is free.

## Open the importer

Go to **Settings**, then **Data & Privacy**, then tap **Import Training History (CSV)** and tap **Choose File**.

## What the file needs

The importer reads these files, and the review tells you which one it recognised:

- **Barforge Weightlifting's own export**, from iPhone or Android.
- **Hevy.** In Hevy, open Profile, Settings, Export & Import Data, Export Data, then Export Workouts. The importer looks for the columns title, start_time, exercise_title, set_type, weight_kg or weight_lbs, reps and rpe. Start times need English month names, and a start time in another language is listed as skipped. Times are read in your phone's time zone, so a workout near midnight can land on the neighbouring day.
- **Strong.** Export your workouts from Strong. The importer looks for Date, Workout Name, Exercise Name, Set Order, Weight, Reps and RPE. W marks a warm-up set, and D and F mark drop and failure sets, which are imported as working sets. Older Strong files do not name the weight unit, so after you choose the file the review asks whether the weights are in kg or lb. Pick the unit Strong was set to, because the wrong one scales every weight by 2.2.
- **Any other spreadsheet** with a date, an exercise, reps and a weight for every set. Other apps' files are not read by name.

For a spreadsheet, **Date**, **Exercise**, **Reps** and **Weight** are needed, and **Set**, **RPE**, **Result**, **Session name** and **Kind** are optional. The weight unit, kg or lb, is detected from the weight column header or from a **Unit** column. A row with a blank unit is read in the unit you use in the app, and the review tells you when that happened. If there is no **Result** column, every set counts as made.

## How rows are handled

- **Exercises** are matched to the app's library by name, allowing for certain spellings such as plurals, "C+J" and "and" for "&". Other names are shown under **Match Exercises**, where you pick the lift, choose one from the library or skip those rows. Skipped rows are listed for you with how many there are. The app never invents an exercise. The library is built around competitive weightlifting, so a lift such as the bench press is not in it. "Squat (Barbell)" is read as the back squat, and "(Barbell)" is ignored on other names.
- **Timed, distance and bodyweight movements** are skipped.
- **Sets you already have** are skipped. A set counts as a duplicate when the day, the exercise and the set number are the same. Without a **Set** column, the set number is the row's order for that exercise in that session. A skipped row still counts, so you can fix a name in the file and import again without adding a set twice.
- **Dates written as 3/4/2025** are read in your phone's date order. When that was a guess, the review screen warns you.
- **A date or time that does not exist**, such as 30 February or 24:00, is never moved to a neighbouring day. The row is skipped as **Date could not be read** and appears in the review's skipped list, so you can correct the file and import again.
- Only the first 20,000 rows of a file are read, and the review warns you if there are more.

## Review, then import

Before anything is saved you see a review: the counts, the skipped rows with the reason for each, the exercise names that did not match, and any warnings. Nothing is saved until you tap **Import**. To stop, leave without tapping it.

Imported sessions carry the note **Imported from a CSV file.** so you can tell them apart in your Log Book. The done screen has **Undo This Import** while it is open; after that, delete sessions one at a time in the Log Book. If the import finds a made single that beats your PR, or one for a lift with no PR yet, that screen also asks **Set your PRs from this history?**. <!-- until next -->Every row is off until you switch it on.<!-- /until --><!-- since next -->Lifts with no PR yet start switched on, and a lift that already has a PR starts off. Check the list before you save and switch off anything that is not real.<!-- /since --> If the save fails, nothing from that import is kept, and you can try again.

:::note[Android]
The **Import Training History (CSV)** row is in the **Data** section of **Settings**, next to Export, not under Data & Privacy. Tap it, tap **Choose File**, then pick the file with the system document picker.
:::
