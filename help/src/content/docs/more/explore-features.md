---
title: Explore features and tips
description: Find what the app can do in the Explore list, what the daily feature card and tips are, how to turn them off, and where What's New lives.
covers:
  - docs/product/discoverability-spec.md
  - shared/contracts/discovery.json
  - shared/ios/App/Features/Discovery/ExploreFeaturesView.swift
  - shared/ios/App/Features/Discovery/FeatureCard.swift
  - shared/ios/App/Features/Me/MeHubView.swift
  - shared/ios/App/Features/Me/SettingsView.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/discovery/
verified_for: "1.8"
since: "1.8"
---

Barforge Weightlifting does more than its tabs show at first glance. Three things help you find the rest: the Explore list, a feature card on the Train screen, and short tips that appear when something would help you right now. All three stay on your phone, and you can switch them off in one place.

## Explore features

Open the **Locker** tab. **Explore features** is the first row. Its second line reads "{n} things it can do · {m} tried", so you can see how much you have used.

On the Explore screen:

- **Search** looks through the names and one-line descriptions. Try a word like grade, injury or meet.
- **Filters:** **All**, **New**, **Not tried** and **Pro**. When you have used everything in a filter, the screen says so.
- **Sections** group the features by what they are for, such as training, Bar Trace and settings.
- **Tap a row** to open the feature itself. A Pro feature opens too: if you do not have Pro you see the feature's own screen and then what Pro adds, never a surprise lock.
- **Tap the info button** at the end of a row to read its guide. Once you have tried a feature, a check mark takes the button's place.

A feature counts as tried when you used it or opened its own screen, not just when you passed the row that leads to it. The tried count is kept on your phone and is never sent anywhere.

## The feature card on Train

On the Train tab, below your start section, a card can suggest one feature. It shows at most one a day, and the same card stays all day. Tomorrow brings the next one.

- **Tap the action** to open the feature. The card is gone for the day.
- **Tap the close button** to retire that card for good. Nothing replaces it today.
- **Press and hold the card** for **Hide this card** or **Stop feature ideas**. The second one turns the whole thing off and shows an undo.

A card is skipped on a day when something time-limited, such as a win banner or a meet day card, already has the space. Once you have seen or used every idea, the card stops showing and Explore still holds the full list.

## Tips when you need them

A tip is a small note inside a screen, at the moment it is useful. Examples are a nudge to try Analyze with AI after your tenth finished session, or a reminder that Miss Coach is waiting after a session with untagged misses. Tips never appear on the set screen, the rest timer, the camera or while a meet is running.

- The whole app shows **one new tip or card a day at most**.
- Close a tip and it does not come back. Open the feature it points to and it retires too.
- After you close two in a row, tips go quiet for a week.
- Pro features carry a Pro label before you tap, and tips never use timers or pressure.

## Turn tips off

Open **Locker**, then **Settings**, then the **Help** section.

- **Tips and feature ideas** is on by default. Switch it off to hide the feature card and the tips. Explore stays available, and What's New opens only when you open it yourself.
- **Reset tips** brings back tips and cards you closed or used. On iPhone they return from the next time you open the app. On Android they return at once.

## What's New

After an update, a short What's New screen can show once, listing what changed. It never shows twice for the same version. To read it again, open **Settings**, then **Help**, then **What's New**.

:::note[Android]
On Android, Reset tips works at once, with no restart.
:::
