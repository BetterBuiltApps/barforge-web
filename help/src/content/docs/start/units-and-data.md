---
title: "Kilograms or pounds, and where your data lives"
description: "Switch the weightlifting app between kilograms and pounds, and learn where your training data and video clips are stored on your phone."
covers:
  - shared/ios/Docs/FEATURES.md#Tab 4, Locker
  - shared/ios/App/Features/Me/SettingsView.swift
  - shared/ios/App/Features/Me/DataPrivacySettingsView.swift
  - shared/ios/App/Features/Me/DataExportView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Sharing/TrainingCSV.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/SettingsScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/DataPrivacyScreen.kt
  - shared/ios/App/App/LaunchBootstrap.swift
  - shared/ios/App/App/CloudSyncConfig.swift
  - shared/ios/App/App/DeviceBodyweightStore.swift
  - shared/android/app/src/main/res/xml/data_extraction_rules.xml
  - shared/android/app/src/main/res/xml/backup_rules.xml
  - shared/ios/App/Features/Me/EraseAllDataView.swift
  - shared/ios/App/App/DataEraseService.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/EraseAllDataSheet.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/data/DataErasure.kt
  - shared/ios/App/Features/Me/DiagnosticsView.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/DiagnosticsScreen.kt
  - shared/ios/Core/Sources/BarforgeCore/Domain/Sharing/StatsCSV.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/interop/Exports.kt
  - shared/ios/App/Features/Train/Session/ActiveSessionView+Toolbar.swift
verified_for: "1.8"
---

<video controls playsinline preload="none" poster="/help/videos/v2/K10-poster.webp" width="300" aria-describedby="K10-desc">
  <source src="/help/videos/v2/K10.mp4" type="video/mp4">
  <track kind="captions" src="/help/videos/v2/K10.vtt" srclang="en" label="English" default>
</video>

<p id="K10-desc"><em>Video, 14 seconds, with narration and captions. Units, rest timer, grading, sounds.</em></p>

## Switch between kilograms and pounds

You pick a unit during first-run setup, and you can change it at any time.

1. Open the **Locker** tab.
2. Open **Settings**.
3. Find **Units**, <!-- until next -->near the top just under **Training**<!-- /until --><!-- since next -->near the top, below **Subscription**<!-- /since -->, and choose **Kilograms** or **Pounds**.

Weights then show in your chosen unit, including on the set card, your PRs, your history, and the numbers on screen when you load the bar. Meet Day is the exception: it is always in kilograms, as competitions are.

### What happens to your old numbers

Nothing is rewritten. The app keeps every weight in kilograms behind the scenes and converts it only when it shows you a number. If you switch from kilograms to pounds, your history stays exactly as it was and simply reads differently. You can switch back whenever you like without any rounding creeping into your records.

### Peeking at the other unit during a session

<!-- until next -->

The session screen has a kg/lb button in its toolbar. It shows what that screen would look like in the other unit, which is handy when you want to know what 102.5 kg comes to in pounds. It is a preview only: it ends when you leave the session, it does not change your Settings, and while it is on the working weight cannot be edited. To change the unit for good, use Settings.

<!-- /until -->

<!-- since next -->

The session screen has a unit button in its toolbar, labelled with the unit a tap switches to: **LB** while you view kilograms, **KG** while you view pounds. It shows what that screen would look like in the other unit, which is handy when you want to know what 102.5 kg comes to in pounds. It is a preview only: it ends when you leave the session, it does not change your Settings, and while it is on the working weight cannot be edited. To change the unit for good, use Settings.

<!-- /since -->

## Where your data lives

Your sessions, sets and records are stored on your device, so the app works without a connection. The Data & Privacy screen shows where your training data is kept.<!-- since 1.5 --> On iPhone, the **Data** line says one of three things:<!-- /since -->

<!-- since 1.5 -->

- **This device + iCloud** when it is syncing to iCloud.
- **This device only** when it is not. The note underneath says why: you are not signed in to iCloud, or iCloud sync could not start this time. Your data is safe on the phone but is not backed up to iCloud, so check this before you wipe or replace your iPhone.
- **Not saving** if the app could not open your training data. Nothing logged then is saved. Quit and reopen the app to try again.

On a new iPhone signed in to the same iCloud account, the app waits a few seconds on first launch for your profile to arrive before it asks you to set up. If you open it with no connection, set-up appears as usual, and your synced profile replaces the empty one the next time you launch.

<!-- /since -->

<!-- since 1.6 -->

With iCloud sync on, a workout or PR you log on one of your devices shows up on the others while Barforge Weightlifting is open or in the background, without reopening the app.

A bodyweight taken from Apple Health (**Use Health value** in your profile) stays on that iPhone. It is not synced to iCloud and not included in your iPhone backup. A bodyweight you type in yourself syncs like the rest of your training.

<!-- /since -->

Bar Trace video clips are handled separately. They save to your photo library either way. You can choose in Data & Privacy whether they also sync to iCloud so your other devices can play them, and the screen shows how much space your clips use.

:::note[Android]
Android keeps everything on the phone. There is no iCloud sync and no sync setting. Your sessions, records, profile and Bar Trace clips are stored on this device only, clips are copied into the app's private storage, and the app makes no network calls of its own.<!-- since 1.5 --> Clips you record in the app are also copied to your gallery (Movies, then Barforge Weightlifting) on Android 10 and newer, so you keep the video if you change phones. What your gallery backs up is up to you; Barforge Weightlifting sends nothing.<!-- /since -->
:::

<!-- since 1.6 -->

:::note[Android: a new phone]
Google's cloud backup of your phone carries nothing from Barforge Weightlifting: not your training log, not your clips and not your settings. Moving to a new phone with Android's phone-to-phone transfer, on Android 12 and newer, brings everything across: your history, PRs, programs, meets, clips and settings. On Android 11 and older, phone-to-phone transfer leaves Barforge Weightlifting's data behind too, so export your data as CSV first and import it on the new phone.
:::

<!-- /since -->

<!-- since 1.5 -->

## Export your data as CSV

You can take your data out as spreadsheet files at any time. Export is free.

1. Open **Locker**, then **Settings**, then **Data & Privacy**.
2. Tap **Export Data (CSV)**.
3. Tap **Export All (3 CSV Files)**, or choose a single file.
4. Pick where to send it from the share sheet: Files, Mail, AirDrop, a spreadsheet app, or any other destination you use.

The three files are:

- **Lift Summary.** One row per lift: your best PR, your training max, your heaviest made set, your best estimated one-rep max, how many sessions and sets you have done, your total tonnage, and when you last trained it.
- **Personal Records.** Every PR you have logged.
- **Training History.** Every set you have logged. Warm-up sets are marked and never counted toward your totals. The last two columns, Metric and Quantity, say what a set was measured in: a timed set such as a plank shows its seconds, and a distance set such as a row shows its meters, so neither reads as a rep count or a zero weight.

Weights in the files appear in kilograms and in your chosen unit.

The day columns in Lift Summary (PR Date, Training Max As Of, First Trained and Last Trained) are your own calendar days, in your phone's time zone. A session you did on a Tuesday morning is dated Tuesday, even if you are east of Greenwich and it was still Monday there.

If the app cannot prepare a file for the share sheet, for example when the device is out of storage, nothing is sent and a banner tells you so. Your training log is not affected: free some space and export again.<!-- since 1.6 --> A cell that a spreadsheet would read as a formula, such as a note starting with an equals sign, is written so that it opens as plain text.<!-- /since -->

A dumbbell set's weight is per hand, so its exercise is named with "(dumbbell, per hand)", for example Push Press (dumbbell, per hand). When you import such a file again, those rows are listed as not matched rather than read as a barbell weight.

:::note[Android]
On Android, open **Locker**, then **Settings**, <!-- until next -->and tap **Export PRs, stats & history (CSV)** under **Data**<!-- /until --><!-- since next -->and tap **Export PRs, stats & history (CSV)** under **Data & Privacy**<!-- /since -->. It sends all three files at once through the share sheet, with no screen in between and no way to pick a single file. The files have the same columns, including Metric and Quantity at the end of Training History, and the same day columns in your own time zone. If the file cannot be prepared, Android shows its save-failure banner, which opens with **Couldn't save your last change** and names what it was doing, for example "While exporting your training data". Nothing is sent, and your log is not affected.
:::

:::note
On iPhone, Data & Privacy also holds Import Training History (CSV), which brings in sessions from a spreadsheet and is covered in [Import your training history from a CSV](/help/start/import-from-csv/)<!-- since 1.6 --> and [Import your training history](/help/start/import-your-history/)<!-- /since -->, the Terms & Conditions and Privacy Policy, which you can read offline, a record of when you accepted the Terms, and an About the Data screen that names the sources behind the app's numbers. On Android, Import Training History (CSV) is in **Settings** under **Data**, About the Data is in **Settings** under **About**, and Data & Privacy holds the documents and your acceptance record.
:::

<!-- /since -->

<!-- since next -->

## Send diagnostics when something goes wrong

If something in the app is not working, you can send us a short record of recent errors. It helps us find the cause.

1. Open **Locker**, then **Settings**, then **Data & Privacy**.
2. Under **Help**, tap **Share diagnostics**.
3. Read the text under **What will be shared**. That is exactly what gets sent.
4. Tap **Share diagnostics** and choose how to send it, for example by email. You can also copy it into the form at **Contact Support** in Settings. When you share it, it goes as a text file.
5. Tell us what you were doing when the problem happened.

The record lists the app version, your phone's model and system version, and up to 500 recent events, such as a save that failed or a video that could not be analyzed, each with a time and an error code. It has no lifts, videos, names or notes.

It stays on your phone unless you share it. Nothing is sent automatically, and **Erase all my data** clears it.

:::note[Android]
The steps are the same on Android.
:::

<!-- /since -->

<!-- since 1.8 -->

## Erase all my data

If you want to start over, or you are handing the phone on, Barforge Weightlifting can wipe everything it holds. There is no undo, so export a copy first if you might want one.

1. Open **Locker**, then **Settings**, then **Data & Privacy**.
2. Under <!-- until next -->**Your data**, tap **Erase all my data**<!-- /until --><!-- since next -->**Delete everything**, at the bottom of the screen, tap **Erase all my data**<!-- /since -->. A sheet opens.
3. Read **What is erased** and **What is not**. To keep a copy first, tap **Export your data first** (iPhone) or **Export PRs, stats & history (CSV)** on the same sheet (Android).
4. Type **ERASE** in the box. The red **Erase all my data** button stays off until the word matches exactly.
5. Tap **Erase all my data**, then confirm with **Yes, erase everything**. **No, keep my data** backs out.

While it runs the sheet says "Erasing...". When it is done the app returns to first-run setup, as if newly installed.

### What is erased

- Your training history: sessions, sets and notes.
- Programs, meets, injuries and personal records.
- Bar Trace clips inside the app. On iPhone that includes the copies in your iCloud.
- Calendar events the app added.
- Your settings and preferences, including your tips and what you have tried.
- On iPhone, the same data on your other devices signed in to the same iCloud account.

### What is not erased

- **Apple Health** (Health Connect on Android): anything the app already wrote there stays. Remove it in that app.
- **Clips saved to your Photos library** (your gallery on Android) stay where they are.
- **Files you exported** stay wherever you saved them.
- **Your subscription.** Erasing does not cancel Pro. Manage it in iOS Settings (Google Play on Android). On Android the app keeps its record that you have Pro, so it is still there after an erase.

### iCloud on iPhone

The app removes your data from iCloud as part of the erase. Afterwards it may show a notice if something was left behind:

- Your iCloud copy is removed the next time the phone syncs.
- The phone was not syncing, so the iCloud copy was not reached.
- The copy could not be deleted just now.

In each case the notice tells you how to remove it yourself: open iOS Settings, tap your name, then **iCloud**, **Manage Account Storage**, choose Barforge Weightlifting and tap **Delete Data**. If any calendar events could not be removed, the notice says how many and asks you to delete them in the Calendar app.

### If it fails

If the app could not clear its data, it says "Your training data was not erased" and nothing was deleted, though the rest timer, reminders and calendar events may already have been cleared. Restart the app and try again. If the app could not open its saved data at all, it says nothing was erased and that what you see is a temporary store. Restart, and contact support before erasing if it stays that way.

:::note[Android]
Android has no iCloud, so the confirmation says all of your data goes from this device. Anything the erase could not clean up is listed after it, for example calendar events to delete in your calendar app.
:::

<!-- /since -->
