---
title: The What's New screen
description: What the short What's New screen shows after an update, when it appears, how to open it again and how to find new features in Explore.
covers:
  - shared/contracts/whats-new.json
  - shared/contracts/discovery.json
  - shared/ios/App/Features/Discovery/WhatsNewSheet.swift
  - shared/ios/App/Features/Discovery/ExploreFeaturesView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Discovery/WhatsNewPicker.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/discovery/WhatsNewSheet.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/SettingsScreen.kt
verified_for: "next"
since: "next"
---

After an update, Barforge Weightlifting shows a short screen with up to three things that are new, so you do not have to read release notes to find them. This page covers when it shows, what is on it and how to find new features later.

## When it appears

- The first time you open the app after an update that has something to show.
- **Once.** Close it any way you like, and it does not come back for that version.
- **Never over a workout.** If a session is open or on screen, it waits for the next time you open the app.
- Not on a new install: you start with this version already counted as seen.
- Only while **Tips and feature ideas** is on in Settings, under Help. It also counts as the one new idea of the day, so the card on Train and any tip wait until tomorrow.

If you skipped an update, the screen can use its spare places for what you missed, up to three in all.

## What is on it

The screen is titled "New in Barforge Weightlifting" and names the version. Each of the up to three items has a title, one line and a **Try it** button that takes you straight to the feature. An item for a Pro feature carries a **Pro** label if you do not have Pro, and Try it still opens the feature's own screen.

- **Done** (iPhone, top right) or **Got It** (Android) closes the screen.
- **See everything you can do** (iPhone) closes it and opens Explore with the **New** filter on.

## Open it again

1. Open **Locker**, then **Settings**.
2. In the **Help** section, tap **What's New**.

This opens the newest version's screen at any time, whether or not the tips switch is on and whether or not you saw it before.

## Find new features in Explore

In **Locker**, **Explore features** is the first row. Its **New** filter lists the features added in the latest two updates, and the Locker row shows a count such as "1 NEW" for the newest update's features you have not opened yet. A feature stops counting as new once you open it. See [Explore features and tips](/help/more/explore-features/) for the rest of Explore.
