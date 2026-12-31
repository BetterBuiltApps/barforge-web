---
title: The daily idea card and moment tips
description: How the one-idea-a-day card on Train and the short tips at the right moment work, when they stay away, and how to switch them off or bring them back.
covers:
  - shared/contracts/discovery.json
  - shared/ios/App/Features/Discovery/FeatureCard.swift
  - shared/ios/App/Features/Shared/AppTips.swift
  - shared/ios/App/Features/Shared/MomentTipSlot.swift
  - shared/ios/App/Features/Me/SettingsView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Discovery/MomentTips.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Discovery/DiscoveryPolicy.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/discovery/FeatureCard.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/SettingsScreen.kt
verified_for: "1.8"
since: "1.8"
---

The app has more in it than the tabs show. Two quiet helpers point at the parts you have not tried: a card on the Train tab, and short tips that appear on a screen when they would help. Both are matched to what you have actually done, both are free to ignore, and one switch turns them off. For the full list of features, see [Explore features and tips](/help/more/explore-features/).

## The card on Train

Under your start button, the Train tab can show one card with one idea. It has a title, a line about what the feature does and an action button. Ideas include Build My Workout, Injuries, Compare, Looks and importing from another app.

- **Tap the action** to go straight to the feature. That idea is done and the card goes away for the day.
- **Tap the close button** to hide that idea for good. Nothing replaces it today.
- **Press and hold the card** for a menu with **Hide this card** and **Stop feature ideas**. Stop feature ideas turns the whole thing off and shows a message with an undo.

The same card stays all day. Tomorrow brings a different idea, if one fits.

### When it stays away

- On a day with a **win banner** or a **meet** card on Train, the card is skipped, so your big moment keeps the space.
- On your first day, and until you have finished your first workout.
- For a week, after you close two ideas in a row without opening either.
- When What's New or a tip has already used today's one idea (see below).
- When you have switched ideas off in Settings.

An idea that you have been shown on three different days retires on its own. A Pro idea is marked **Pro**, and the app does not offer one to a free account more than about once a week.

<!-- since 1.11 -->

Two things are separate from the daily card and have their own guides: the [plateau breaker](/help/train/plateau-breaker/) card on Train, which has its own switch, and the [monthly challenge](/help/more/monthly-challenge/) on Gains.

<!-- /since -->

## Tips at the right moment

A tip is a one-line note, usually with one button, that shows up on the screen where it helps. It never appears during a set, on the rest timer, in the camera or while a meet is running. At most one new tip or card shows per day across the whole app. Close a tip and it does not come back, and opening the feature it points to retires it too.

These are the moments that can bring one:

- **After your tenth finished workout:** ask an AI about your training. The button opens Analyze with AI, which is Pro.
- **The same muscle sore for a third time in two weeks:** the check-in offers to log it in Injuries, so workouts train around it. It only shows when you have no active injury logged.
- **A finished session with two or more misses and no reason tagged:** a note on the finish summary points to Miss Coach (see [How Miss Coach works](/help/train/miss-coach/)).
- **You filmed the same lift twice:** a tip offers Compare, which is Pro. **Three times:** the next tip points to your progress card for that lift.
- **A clip worth sharing:** after a clip that graded B or better, or set a speed record, the player offers to share it with the trace and grade on it.
- **You opened the Sinclair calculator on two different days:** a tip there asks whether you have a meet coming and offers Meet Planner, which is Pro.
- **Your first Build My Workout preview:** a line on the builder says every pick has a reason, and where to read it.
- **A watch or Health data saw your session:** the finish summary says rest can end when your heart rate settles. The button turns it on. (Apple Health on iPhone, Health Connect on Android.)
- **Masters age group:** on your profile, a tip says grading now accounts for your masters age group, or, if you have filmed a lift and have not added a date of birth, offers masters grading. See [Masters grading and mobility](/help/bar-trace/film-a-lift/#masters-grading-and-mobility).

A tip waits for its moment. If the moment has been true for two weeks and the tip never showed, it is dropped.

<!-- since next -->

## Tell us what's missing

After your third training day, a **What's missing?** card can show on Train. **Tell Us** opens our contact page, **Not Now** hides it for a while, and **Don't Ask Again** turns it off. It never shows next to the max card. After a new record and your fifth training day, the app may also ask for a store review. That is your phone's own review box, shown at most once per version.

<!-- /since -->

## Turn them off, or bring them back

1. Open **Locker**, then **Settings**, then the **Help** section.
2. **Tips and feature ideas** is on by default. Switch it off to hide the card and every tip.
3. **Reset tips** brings back every idea and tip you closed, used or finished. On iPhone they come back the next time you open the app, and the screen says so. 

:::note[Android]
On Android, Reset tips works at once and the screen says "Tips are back."
:::

Turning the switch off does not touch Explore or the What's New screen: Explore stays in the Locker, and **What's New** in the same Help section still opens when you tap it (see [The What's New screen](/help/more/whats-new-screen/)). Everything the card and tips remember stays on your phone.
