---
title: Start a session with Siri or a shortcut
description: Ask Siri or use the Shortcuts app to open today's session, your Log Book, your PRs or the days to your meet.
covers:
  - shared/ios/App/App/Intents/BarforgeWeightliftingIntents.swift
  - shared/ios/App/App/Intents/NextMeetCountdownIntent.swift
  - shared/ios/App/App/Intents/IntentRouting.swift
  - weightlifting/ios/App/App/Intents/SpokenLiftEnum.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/SiriAnswers.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/MeetCountdown.swift
  - weightlifting/android/flavor/main/res/xml/shortcuts.xml
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/shortcuts/ShortcutRequests.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/shortcuts/AppShortcuts.kt
  - weightlifting/ios/App/App/Intents/WeightliftingShortcuts.swift
  - shared/android/app/src/main/res/values/strings.xml
verified_for: "1.8"
since: "1.5"
---

Siri and the Shortcuts app can take you straight to the part of Barforge Weightlifting you use most, without you finding it first. Most of this is free. The meet countdown is part of **Pro**.

## What you can ask for

- **Start My Session**: opens today's session so you can start it. With nothing scheduled, it says so and starts nothing. If a workout is already open and nothing is scheduled, Siri also leaves you in the workout.
- **Open My Log Book**: opens your Log Book. If a workout is open on screen, Siri leaves you in it and tells you to finish or leave it first.<!-- since next --> While the camera, Delayed Replay or a clip being analysed is open, no request moves you away from it, and a short message on screen says to close it first. A widget tap gets the same message.<!-- /since -->
- **Show My Next Meet Countdown**: Siri answers out loud with the days left, for example "12 days to NAME." It names the next meet that is today or still to come, so once a meet has passed it moves on to the next one in your season under **Later meets**. If every meet has passed, it says how many days ago the last one was and that no upcoming meet is planned. With no meet at all, it says there is no meet planned. The Meet Planner is **Pro**, so on the free plan Siri tells you the countdown is part of Pro.

<!-- since 1.6 -->

- **What's My PR**: Siri says your best for a lift out loud, with the date you set it, for example your snatch PR. If that best came from the 1RM calculator rather than a lift, Siri calls it an estimate. Say the lift in the request, or Siri asks "Which lift?".
- **What's My Next Session**: Siri tells you what is scheduled next and when, without opening the app.
- **Log a PR**: Siri asks for the weight, then opens the new PR sheet with the lift and weight filled in. **Nothing is saved until you tap Save**, so check the number first. If a workout is open on screen, Siri leaves you in it and nothing is logged.

The lifts Siri knows are snatch, clean and jerk, clean, back squat, front squat and power snatch. PR and next-session answers are free.

Siri speaks these answers on your phone, and that includes when it is locked, so anyone nearby can hear your PR. Nothing is sent to Barforge Weightlifting.

<!-- /since -->

## Ask Siri

Say one of these, using the app's name at the end:

- "Start my session in Barforge Weightlifting"
- "Open my Log Book in Barforge Weightlifting"
- "How long until my meet in Barforge Weightlifting"
<!-- since 1.6 -->
- "What's my snatch PR in Barforge Weightlifting"
- "What's my next session in Barforge Weightlifting"
- "Log a snatch PR in Barforge Weightlifting"
<!-- /since -->

On iPhone, a request made before first-time setup is finished waits until you finish it.

## Use the Shortcuts app

1. Open the **Shortcuts** app.
2. Tap the plus button to make a new shortcut, then tap **Add Action**.
3. Search for **Barforge Weightlifting** and pick **Start My Session**, **Open My Log Book** or **Show My Next Meet Countdown**<!-- since 1.6 -->, or **What's My PR**, **What's My Next Session** or **Log a PR**<!-- /since -->.
4. Tap **Done**.

:::note[Android]
Android has no spoken phrases yet. Instead, touch and hold the Barforge Weightlifting icon to see the app's shortcuts: **Start my session**, **Log Book**, **Next meet**<!-- since 1.6 --> and **Log a PR**<!-- /since -->. Drag any of them onto your home screen to keep it there.

**Next meet** opens the Meet Planner. A shortcut tapped while a workout or the camera is open does not interrupt it. A short message, <!-- until next -->**Finish or leave this workout first**, tells you it was skipped.<!-- /until --><!-- since next -->such as **Finish or leave this workout first** or **Close the camera first**, tells you it was skipped.<!-- /since --> A shortcut tapped before first-time setup is finished does nothing.
<!-- since 1.6 -->

**Log a PR** opens the new PR sheet with the weight empty, and nothing is saved until you tap Save. There is still no voice command on Android.

<!-- /since -->
:::
