---
title: "Profile, XP, badges and settings: the Locker"
description: "Where to find your profile, XP and badges, settings, Apple Health or Health Connect, and your subscription in the Locker tab."
covers:
  - shared/ios/Docs/FEATURES.md#Tab 4, Locker
  - shared/ios/App/Features/Me/SettingsView.swift
  - shared/ios/App/Features/Me/Progress/PlayerProgressView.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/SettingsScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/PlayerProgressScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/LockerHomeScreen.kt
  - shared/ios/App/Features/Me/TrainingSettingsView.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/TrainingSettingsScreen.kt
  - shared/ios/App/Features/Me/MeHubView.swift
  - shared/ios/App/Features/Me/ProfileView.swift
  - shared/ios/App/Features/Me/DataPrivacySettingsView.swift
  - shared/ios/App/Features/Me/Progress/AchievementDetailSheet.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/DataPrivacyScreen.kt
verified_for: "1.8"
---

The Locker tab is about you: who you are as a lifter, how you are progressing, and how the app behaves.

<!-- until next -->

![The Locker tab: your profile card, level and XP, Sinclair, Total and ratio tiles, then My Gyms, Body, Profile and Settings.](../../../assets/screens/locker.png)

<!-- /until -->
<!-- since next -->

![The Locker tab: your profile card, level and XP, Sinclair, Total and ratio tiles, then My Gyms, Injuries and Settings.](../../../assets/screens/locker.png)

<!-- /since -->

<video controls playsinline preload="none" poster="/help/videos/v2/K4-poster.webp" width="300" aria-describedby="K4-desc">
  <source src="/help/videos/v2/K4.mp4" type="video/mp4">
  <track kind="captions" src="/help/videos/v2/K4.vtt" srclang="en" label="English" default>
</video>

<p id="K4-desc"><em>Video, 22 seconds, with narration and captions. 275 / 900 XP to level 4. Records, lifts analyzed, sessions and more. Tracked on the same screen.</em></p>

## Your profile and numbers

The top of the Locker shows your photo, age category, bodyweight and experience, plus your level, XP and streak. Three stats sit underneath: Sinclair, your total, and your clean and jerk to snatch ratio. Tap any of them to open the tool that works it out. That includes a stat showing a dash, where the tool will tell you what is missing.

<!-- until next -->

Open your profile to set your name, date of birth, bodyweight, weight class, photo and height. A Technique section walks you through finding your grip, squat stance, lead leg and dip depth. On iPhone, **Use Health value** under bodyweight takes your latest weigh-in from Apple Health. That reading stays on this iPhone and is not synced to iCloud, and the row says so. A bodyweight you type in yourself syncs to your other devices as before.

<!-- /until -->
<!-- since next -->

Tap the card at the top (**Set Up Your Profile** until you add a name) to set your name, date of birth, bodyweight, weight class, photo and height. A Technique section walks you through finding your grip, squat stance, lead leg and dip depth. On iPhone, **Use Health value** under bodyweight takes your latest weigh-in from Apple Health. That reading stays on this iPhone and is not synced to iCloud, and the row says so. A bodyweight you type in yourself syncs to your other devices as before.

<!-- /since -->

Other sections in the Locker:

- **My Gyms**: your home, club and competition gyms, each with its own bar and plates. Workouts and tools use your default gym.
<!-- since 1.8 -->

- **Explore features**: the first row. It lists what the app can do, with search and filters, and counts how many you have tried (see [Explore features and tips](/help/more/explore-features/)).

<!-- /since -->
<!-- since 1.7 -->

- **Analyze with AI**: the row under Explore features. It writes your log as one file for ChatGPT, Claude or Gemini, made on your phone and shared only when you choose. It is part of Pro (see [Analyze with AI](/help/more/analyze-with-ai/)).

<!-- /since -->
<!-- until next -->

- **Training heatmap**: opens **Gains**, where a year of training days is shown as a grid.

<!-- /until -->

## <!-- until next -->Body<!-- /until --><!-- since next -->Injuries<!-- /since -->

Open **<!-- until next -->Body<!-- /until --><!-- since next -->Injuries<!-- /since -->** to log an area you are training around, check in with a pain rating, and see how the app adjusts. It changes your training, not your treatment. The row's second line reads "<!-- until next -->Injuries and pain, trained around<!-- /until --><!-- since next -->Sore spots and pain we train around<!-- /since -->". Full guide: [Train around an injury with Body](/help/more/body/).

## Progress, XP and badges

<!-- until next -->

**Gains** also holds a **training heatmap**: a year of training days as a grid, one square a day, with a darker square for a bigger day. A day counts when you attempted at least one set, and the shades are scaled to your own biggest days. It is free.

<!-- /until -->

Tap the level strip to open **Gains** and see your level, an XP breakdown, your streak and your badges. Tap a badge to see more: many locked ones show how close you are, and one you have earned can be shared as an image with **Share Badge**.<!-- since 1.5 --> Further down, Training Volume shows how your logged sets split between the lifts, pulls and squats (see [Read your training volume](/help/train/training-volume/)).<!-- /since --><!-- until next --> The Train dashboard also has a Gains tile for the last four weeks, and tapping it opens this screen.<!-- /until -->

## Settings

Open Settings from the Locker. The main rows are:

<!-- until next -->

- **Training**: rest timer, bar choice, your warm-up ramp, and how custom workouts pick exercises. It also holds **Drift heads-up before heavy singles**, the note a set card shows before a heavy single when today's filmed reps show the bar drifting forward. The note is Pro, and the switch is on until you turn it off.
- **Reset Your Numbers**: coming back from illness or injury? Enter what you can lift now and workouts load from that. Your records stay untouched.
- **Apple Health** (Health Connect on Android): four switches for adapting rest, suggesting readiness, saving workouts and syncing bodyweight.
- **Calendar**: sync your upcoming sessions and planned meets to your calendar (see [Put your sessions in your calendar](/help/train/calendar-sync/)).
- **Film Room**: the grading level for technique grades. It changes the technique grade only.
  Masters is the default for masters lifters. Under it, **Mobility** (squat depth and overhead) lets the grade allow for a body that can't reach a full catch yet. See [Grading that fits your body](/help/bar-trace/film-a-lift/#grading-that-fits-your-body).

- **Session Coaching**: **Hold to verify**, off until you turn it on. On technique sets of a lift with a catch, the set card reminds you to hold the receiving position for a slow two or three count before you recover. It never stops you logging the set and times nothing.

- **Sounds**, and **Units** for kilograms or pounds.
- **Appearance**: light or dark theme, a look, and Gym Branding (see [Light, dark and your gym's look](/help/more/appearance/)).
- **Data & Privacy**: clip storage, exporting your data as CSV files and importing a training history from one (see [Import your training history from a CSV](/help/start/import-from-csv/)). On Android those two rows sit under **Data** in Settings itself, and the Privacy Policy and Terms are in Data & Privacy under **Legal** on iPhone, and under **About** in Settings on Android. **Erase all my data** is in Data & Privacy too, under **Your data**: see [Erase all my data](/help/start/units-and-data/#erase-all-my-data).

<!-- /until -->
<!-- since next -->

- **Training**: every rest setting (default rest, countdown, alert, spoken rest cues and adapting rest to your heart rate), bar choice, your warm-up ramp, how custom workouts pick exercises, the drift heads-up before heavy singles (Pro) and **Hold to verify**. **Reset Your Numbers** is here too: coming back from illness or injury, enter what you can lift now and workouts load from that. Your records stay untouched.
- **Subscription**: your plan, See Pro and Restore Purchases.
- **Units**: kilograms or pounds.
- **Bar Trace**: the grading level for technique grades, and **Mobility** (squat depth and overhead). See [Grading that fits your body](/help/bar-trace/film-a-lift/#grading-that-fits-your-body).
- **Health** (Apple Health, or Health Connect on Android): switches for suggesting readiness, saving workouts and syncing bodyweight.
- **Calendar**: sync your upcoming sessions and planned meets to your calendar (see [Put your sessions in your calendar](/help/train/calendar-sync/)).
- **Appearance**: light or dark theme, a look, and Gym Branding (see [Light, dark and your gym's look](/help/more/appearance/)).
- **Accessibility**: celebration sounds, reduced celebrations, charts as tables and Accessibility view.
- **Help**: Quick Start, the guides, support, What's New, tips and Share diagnostics.
- **Data & Privacy**: clip storage, exporting and importing your data, the Privacy Policy and Terms, and, last, **Erase all my data** (see [Erase all my data](/help/start/units-and-data/#erase-all-my-data)). On Android the export and import rows sit in this section of Settings itself.

<!-- /since -->

## Accessibility

<!-- until next -->

In Settings, the Accessibility section has four switches:

<!-- /until -->
<!-- since next -->

In Settings, the Accessibility section holds these:

<!-- /since -->
<!-- until next -->

- **Spoken rest cues**: says when 30 seconds remain, then when rest is over and what is next.

<!-- /until -->
<!-- since next -->

- **Spoken rest cues** is now on the **Training** screen, with the other rest settings.

<!-- /since -->
<!-- since 1.5 -->

- **Show charts as tables**: opens a table of the same numbers under every chart.
- **Accessibility view**: draws your next set very large with bigger Made and Miss buttons and clear edges on controls.

<!-- /since -->

<!-- since next -->

A table opens on your latest 8 entries, with **Show all** for the rest.

<!-- /since -->

- **Reduce celebrations**: skips confetti, haptics and sounds. You still earn XP and badges.

## Subscription

The Subscription section shows your plan and lets you view Pro. **Restore Purchases** brings back a subscription after reinstalling or moving to a new phone. If you have a subscription, **Manage Subscription** opens your Apple settings.

<!-- since 1.5 -->

## Help and support

Help now lives in Settings. **Quick Start** works offline. **How-to Guides** opens these articles and needs an internet connection. **Contact Support** opens the support page.

<!-- /since -->

<!-- since 1.8 -->

Two more rows sit in the same section:

- **Tips and feature ideas** is on by default. Turn it off to hide the feature card on Train and the tips. What's New then opens only when you open it from Settings.
- **Reset tips** brings back tips and cards you have closed or used. On iPhone they return from the next launch. On Android they return at once.

There is also a **What's New** row that reopens the newest update screen. See [Explore features and tips](/help/more/explore-features/), [The daily idea card and moment tips](/help/more/tips-and-ideas/) and [The What's New screen](/help/more/whats-new-screen/).

<!-- /since -->

:::tip
Switching to a new iPhone? Tap Restore Purchases once you have signed in with the same Apple ID.
:::

:::note[Android]
On Android, Pro is billed to your Google Play account.<!-- since 1.5 --> While you are on Free, the Subscription screen lists what Pro includes above the plan buttons. If prices cannot load there is a Try Again button, and if a purchase does not go through, a line under the buttons says so. If you pay with a slower method such as cash or a bank transfer, the screen says the payment is pending, and Pro unlocks as soon as Google Play confirms it. Buying again does not speed it up.<!-- /since --> Once you have Pro, the screen has a Manage in Google Play button to change or cancel it. There is no Restore Purchases button: the app checks Google Play for your subscription itself, so a new phone signed in with the same Google account gets Pro back.<!-- since 1.6 --> If Google Play cannot be reached when the app opens, Pro stays on from the last time Google Play confirmed it, for up to seven days.<!-- /since -->
:::
