---
title: Where to find history import
head:
  # Same subject as /help/start/import-your-history/, which is the page search should show. This address stays because it is linked.
  - tag: link
    attrs:
      rel: canonical
      href: https://barforgeweightlifting.com/help/start/import-your-history/
description: Where to find the import, which files it reads, and what to expect before you bring an old log into the Log Book.
covers:
  - shared/ios/App/Features/Me/DataPrivacySettingsView.swift
  - shared/ios/App/Features/Me/HistoryImportView.swift
  - shared/ios/App/Features/Me/HistoryImporter.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/interop/history/HistoryImportScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/SettingsScreen.kt
verified_for: "1.8"
since: "1.8"
---

Import brings workouts from a file or another app into your Log Book, so your records and trends start full. It is free, and nothing leaves your phone.

## Open it

Open **Locker**, then **Settings**, then **Data & Privacy**, and tap **Import Training History (CSV)**.

## Steps

1. Choose how to bring it in: **Choose File** (CSV, TSV or text), **Paste from Spreadsheet**, or **Get the Template**.
2. Review what the app read. It shows how it read your dates, your unit, and the first sets as read.
3. Confirm any exercise names it is not sure about under **Match Exercises**. Nothing is guessed.
4. Tap **Import** with the session count, such as "Import 12 Sessions". They land in your Log Book with the note "Imported from a CSV file."
5. Optionally let the app set PRs from the history. <!-- until next -->All are off until you switch on the ones that are real.<!-- /until --><!-- since next -->Lifts with no PR yet start switched on, so switch off any that are not real.<!-- /since -->

## Good to know

- Hevy and Strong exports, this app's own export and spreadsheets work. Excel and Numbers files themselves are not read, so export them as CSV or paste the cells.
- A file that names no unit asks you which one. The wrong unit scales every weight by 2.2.
- Sets already in your log are skipped, so importing a file twice adds nothing. Timed, distance and bodyweight movements are skipped, and so are program plans.
- Skipped rows are listed by reason, and you can share the list.
- **Undo This Import** removes exactly what the import added, while that screen is open. Afterwards, delete imported sessions one at a time in the Log Book.

Full walkthroughs: [Import your weightlifting log from another app](/help/start/import-your-history/) and [Import from CSV](/help/start/import-from-csv/).

:::note[Android]
Settings has **Import Training History (CSV)** as well, with the same steps.
:::
