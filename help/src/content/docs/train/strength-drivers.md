---
title: "Strength Drivers: what moves your lifts"
description: "Find out which habits in your own training log go with your strongest weeks, what each verdict word means, and what to try for two weeks."
covers:
  - Docs/FEATURES.md#Dashboard (`Train/Dashboard/DashboardView.swift`)
  - Docs/FEATURES.md#PR tracker (`Train/PRTracker/`)
  - shared/ios/App/Features/Train/StrengthDrivers/StrengthDriversHubView.swift
  - shared/ios/App/Features/Train/StrengthDrivers/DriverDetailView.swift
  - shared/ios/App/Features/Train/StrengthDrivers/DriverComponents.swift
  - shared/ios/App/Features/Train/StrengthDrivers/StrengthDriversService.swift
  - shared/ios/App/Features/Train/StrengthDrivers/DriverGapViews.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Progression/StrengthDriversGaps.swift
  - shared/ios/App/Features/Train/Dashboard/StrengthTrendTile.swift
  - shared/ios/App/Features/Train/Session/DriverNudgeBanner.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Progression/StrengthDrivers.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Progression/StrengthDriversCopy.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Progression/HealthReadCopy.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Progression/HealthReadSchedule.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/strengthdrivers/StrengthDriversHubScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/strengthdrivers/DriverDetailScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/strengthdrivers/StrengthDriversService.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/progression/StrengthDriversCopy.kt
verified_for: "1.8"
since: "1.5"
---

The Strength tile tells you whether you are getting stronger. This guide is about the next question: what is going along with it? The app looks through your own log for things that move with your lifts, such as your bodyweight, your sleep and how many sessions you trained, and tells you which ones seem to be working for you and which against you.

## Where to find it

1. **Train tab, Strength tile.** The tile shows one verdict, the factor it is about, a line saying why, and sometimes a **Fix next** action<!-- since next -->, which sits in a box beside your 12-week figure<!-- /since -->. Free.
2. **What's moving your lifts.** Tap this button on the tile, or the same entry on the Strength card in the PR Tracker, to open the full list of what the app found.
3. **PR Tracker.** Tapping the Strength tile opens the PR Tracker, as before.

The verdict and the **Fix next** line are free. The full list, each factor's detail and the numbers behind them are Pro. The bodyweight explanation is free too.

## The verdict words

Each verdict has a word, an icon and a colour. The word and icon always say it too, so colour is never the only clue.

| Verdict | What it means for your lifts |
|---|---|
| **Great** | This goes with your lifts, and you are well on the good side of your usual. |
| **Good** | This goes with your lifts, and you are about at your usual. |
| **Hurting** | This goes with your lifts, and you are on the wrong side of your usual. |
| **Explains dip** | Your strength dipped, and this is a reason you can see. |
| **Fine** | Nothing in your log links this to your lifts. |

Your usual is your own middle value across the weeks the app looked at. It is not a target, and it is not compared with anyone else.

A dip is never shown as a failure. Nothing on this screen is red.

## Lighter but stronger

Bodyweight gets its own check, and it is arithmetic rather than a guess. Suppose you dropped from 95 kg to 86 kg. The bar numbers on your Strength tile may read down about 6 percent, but per kilo you may be up about 4 percent. The app says so in plain words: "You are 9 kg lighter. Per kilo, your strength is up 4.1%." If you use pounds, it says "Per pound".

Per kilo is a simple way to compare your strength with your own weight. It does not tell you how you rank against anyone else, and it is not advice about your weight.

## What it needs

Before it can tell you anything, the app needs:

- **About 12 weeks of training** with the tracked lifts (snatch, clean and jerk, front squat, back squat and strict press). A lift counts once you have trained it in at least four different weeks in that time.
<!-- until 1.8 -->
- **About eight weeks of entries** for each thing it checks. Until then, the factor says what to log, for example:
  - **Bodyweight:** "Log your weight weekly to see if it matters."
  - **Sleep and eating ratings:** "Rate sleep and food when you start a session."
  - **Fatigue:** "Add a weekly reflection."
  - **Effort:** "Log RPE on your working sets."
<!-- /until -->
<!-- since 1.8 -->
- **About eight weeks of entries** for each thing it checks.
<!-- /since -->
- **Apple Health** for sleep, resting heart rate and HRV. Turn on **Suggest readiness** under Settings, then Apple Health. If it is off, the app says: "Connect Apple Health to see if sleep and recovery matter for you." The app reads up to a year of this history, and it reads it only when that switch is on.

Until there is enough data, the tile says how many more weeks it needs.

Once you have logged ten sessions, the What's moving your lifts screen also shows a **Want a second opinion?** card with **Analyze with AI**. See [Analyze with AI](/help/more/analyze-with-ai/).

<!-- since 1.8 -->
### What would sharpen this

Pro shows a **What would sharpen this** card on the What's moving your lifts screen. Each line names one thing the app is waiting for, and counts it, so you know exactly what is missing instead of being told to wait:

| Line | What it counts | What to do |
|---|---|---|
| Strength readings | Weeks with a tracked lift so far, out of the 12 needed. A deload week does not count | Keep training |
| A lift, for example "Clean and jerk in 2 weeks" | Weeks you trained that lift. It joins your strength line once it is in 4 | Train it more often, if your plan has it |
| RPE | How many of your sets have an RPE, and how many weeks have it on at least 5 sets, out of 8 | Answer the effort question after **Made** instead of skipping it |
| Make rate | Weeks with fewer than 10 barbell attempts | None needed; it fills in on its own with more attempts |
| Bodyweight | Weeks with a weight logged, out of 8 | Tap **Log weight** |
| Reflections | Weekly reflections, needed in 8 weeks to read fatigue | Tap **Add reflection** |
| A rating that never changes, for example "Your sleep ratings are always 3" | The same answer every time can't show a pattern | Rate each day as it really was |
| Pain | Weeks where an injury was open and had no pain check-in, so pain is unknown | Tap **Check in pain**, shown while the injury is still open |
| Apple Health | Health is connected, but has little or no sleep or heart data | Wear your watch, overnight too |
| Anything else, for example eating ratings | Weeks with an entry, out of 8 | Rate it when you start a session |

A line appears only when that thing fell behind the weeks you trained. If something is in every week you trained, it is just waiting on time, and the strength readings line already says how long.
<!-- /since -->

:::note[Android]
On Android only sleep comes from Health Connect; the app does not read HRV or resting heart rate. The message reads "Connect Health Connect to see if sleep and recovery matter for you." Tap **Connect Health Connect** under <!-- until 1.8 -->**To learn more**<!-- /until --><!-- since 1.8 -->**What would sharpen this**<!-- /since --> on the What's moving your lifts screen. That also turns on **Suggest readiness**, which you can switch off later in Settings. The app does not ask for older Health Connect data, so when you first connect it can read only about the last 30 days. Until it has enough history, sleep stays on <!-- until 1.8 -->"keep logging"<!-- /until --><!-- since 1.8 -->a Health Connect line in that card, which counts the days it has<!-- /since -->.
:::

### When Apple Health cannot be read

A failed read is never shown as you having no sleep or heart data. The What's moving your lifts screen, and the sleep, HRV and resting heart rate details, say what happened instead:

- **The read failed.** "Apple Health couldn't be read just now." The app waits 15 minutes before it tries again, rather than retrying on every visit, and the line gives the time it will try, for example "It will try again after 9:40 PM." If an earlier read worked, sleep and recovery use that one in the meantime. Either way it ends "Your training log isn't affected": your sessions, sets and PRs do not depend on Health.
- **The read worked but found nothing.** "Apple Health returned no sleep, HRV or resting heart rate." iPhone does not tell the app whether that is because nothing is recorded or because reading it is not allowed, so the line says both and points you to the Health app to check access.
- **Health is not on this device.** The line says sleep and recovery are left out.

While any of these applies, sleep, HRV and resting heart rate drop out of the <!-- until 1.8 -->"keep logging" list<!-- /until --><!-- since 1.8 -->**What would sharpen this** card<!-- /since -->, because logging more would not help.

:::note[Android]
On Android the same lines name Health Connect, for example "Health Connect couldn't be read just now", with the same 15 minute wait and the same "Your training log isn't affected." Health Connect does say whether reading is allowed, so Android splits the empty case in two: "None is recorded yet", or reading "isn't allowed", with a pointer to allow access in Health Connect.
:::

## Why most things say Fine

The app calls something a driver only when the pattern repeats across your weeks and is strong enough that it is unlikely to be chance, given how many things it checks. That bar is high on purpose. For many lifters the answer is "No clear pattern yet." That is a normal result, and it means the app did not find anything it would stand behind.

**Fine** lists are short by design. Read "Fine: sleep, sessions" as "in your log, these do not line up with your lifts", not as a sign that they are right.

## Try this

Each **Try this** is one change, sized to two weeks. After two weeks, log as usual and look again.

The app never asks you to add sets, lift heavier or push harder than your plan. Where a suggestion is about volume or effort, it asks you to do what your plan already has.

## Patterns, not proof

Every screen says "Patterns from your own log, not proof." A pattern is two things that tend to move together in your log. It does not show that one causes the other, and it is not medical advice. If pain is involved, stay within your injury plan and log a check-in.

Everything is worked out on your phone from your own log. Nothing is sent anywhere, and nothing is saved beyond the screen you are looking at.

## The line between sets

The first time you rest in a session, you may see one line under the rest ring. It appears once per session and disappears when the rest ends. It can say:

- **Short sleep last night:** you slept under six hours, or rated your sleep 1 or 2 when you did not log hours. Keep top sets around RPE 8 today.
- **Pain is up today:** your latest check-in is higher than the one before. Stay inside your injury plan, and stop a set early if it bites.
- **Recovery is below your usual**, or you feel tired or smoked. Hit the plan and skip the extras.
- **You slept well**, and for you that goes with good lifting. Run the plan as written.

The line never changes your weights and never adds work. It is free.
