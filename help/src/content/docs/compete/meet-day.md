---
title: Run meet day with the warm-up room
description: Set your openers, pace your warm-ups by counting platform attempts, track each attempt and watch your total build.
covers:
  - shared/ios/App/Features/Compete/MeetDayView.swift
  - shared/ios/App/Features/Compete/MeetSetupView.swift
  - shared/ios/App/Features/Compete/ActiveMeetView.swift
  - shared/ios/App/Features/Compete/MeetAttemptBoard.swift
  - shared/ios/App/Features/Compete/MeetClockCard.swift
  - shared/ios/App/Features/Compete/MeetTotalCard.swift
  - shared/ios/App/Features/Compete/MeetDayCopy.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/MeetPlanner.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/IWFRules.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/MeetScore.swift
  - weightlifting/ios/WeightliftingDomain/Sources/BarforgeWeightliftingDomain/Domain/Sport/Weightlifting/WeightliftingMeetFormat.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/meet/MeetDayScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/meet/MeetSetupContent.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/meet/ActiveMeetContent.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/meet/MeetAttemptBoard.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/meet/MeetClockCard.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/competition/MeetPlanner.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/competition/IWFRules.kt
  - weightlifting/android/domain/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/sport/weightlifting/WeightliftingMeetFormat.kt
verified_for: "1.8"
since: "1.8"
---

Meet Day is the competition-day assistant: a warm-up card paced by the attempts ahead of you, an attempt board, an attempt clock and a live total. Weights are in kg, as at the meet. Setting up a new meet is **Pro**. A meet already running is never locked, and your finished meets stay listed.

## Set up

1. Open the **Tools** tab, then <!-- until next -->**Meet Day** under **Compete**<!-- /until --><!-- since next -->**Meet Day** under **Meet**<!-- /since -->.
2. Enter a **Meet name**, your **Snatch opener** and your **C&J opener**. If you have records, the openers are filled in at 95% of your current strength. Each must be at least the bar weight, or **Start Meet Day** stays off and says why.
3. Check the **Weigh-in bodyweight**. It starts from your profile.
4. Tap **Start Meet Day**.

## On the day

The screen is one scroll, with a **Snatch** and **Clean & Jerk** switch at the top.

1. **Attempts before you:** tap the minus button each time an attempt happens on the platform, and the plus button to add one you missed. Recount the cards now and then. It assumes jumps of 2 to 5 kg in the snatch and 4 to 8 kg in the clean and jerk between other lifters.
2. **The note under it** tells you if you are on schedule, should hold, should compress, or are ready.
3. **Warm-Up Card:** a bar set, then ascending sets, each showing how many attempts out it falls and the plates per side. Tap a set when you take it. If you change your first attempt, the warm-ups follow it.
4. **Attempt clock:** tap **Start clock** when your name is called. It counts one minute, or two with **Following myself (2 min)**, and warns at the final call at 0:30 and at time.
5. **Attempts:** three per lift. Type each weight, then mark **Good lift** or **No lift**. A make suggests the typical next jump, and a miss suggests repeating. A line warns about a weight that breaks the rules, such as one that is not a whole kilo. **Log a change** counts the two changes you get on an attempt, and **Undo** takes one back.
6. **Total:** your best make in each lift added up, with your Sinclair score under it. The total shows a dash until both lifts have a make.

Tap **Finish**, then **Finish & Save**, to end the meet. Your best makes are saved as competition records where they beat your current ones. **Abandon meet** discards the attempts.

To sketch all six attempts before meet day, the free [meet attempt calculator](/calculators/meet-attempt-calculator/) works on the web.

## Gotchas

- The screen picks up where you left it if you leave and come back.
- The Sinclair line needs your sex in your profile and a weigh-in bodyweight.
- Entering weights uses kg even if the rest of the app is in lb.<!-- since next --> The warm-up card loads a kilo bar and kilo plates too, even if your gym is set up in pounds.<!-- /since -->

Plan the build-up to the day in [Meet Planner](/help/compete/meet-planner/). See [Sinclair and Robi points](/help/compete/sinclair-and-robi/) for the score.

:::note[Android]
Android has the same setup, warm-up card, clock, board and total.
:::
