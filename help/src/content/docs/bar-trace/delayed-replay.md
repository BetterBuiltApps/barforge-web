---
title: Watch your set a few seconds later
description: Use Delayed Replay to see each rep on your phone a few seconds after you lift it, without recording anything.
covers:
  - shared/ios/App/Features/BarPath/DelayedReplayView.swift
  - shared/ios/App/Features/BarPath/BarPathHomeView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/DelayedFrameBuffer.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/ui/DelayedReplayScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/ui/BarTraceHomeScreen.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/barpath/DelayedFrameBuffer.kt
verified_for: "next"
since: "next"
---

Delayed Replay is a mirror with a delay. The phone films you and shows the picture a few seconds late, so you can lift and then turn round and watch the rep you just did. It is free, it never records or saves a thing, and it does not use one of your monthly analyses.

## Use it

1. Open the **Bar Trace** tab and tap **Delayed Replay**.
2. Allow camera access the first time. If it is off, the screen says to turn it on in Settings.
3. Prop the phone up so it sees the whole bar. It counts down with **Replay starts in** and the number of seconds.
4. Choose the delay: **3 s**, **5 s**, **8 s** or **10 s**. Changing it restarts the count.
5. Lift, then watch the replay on the same screen. Tap **Done** when you finish.

The button beside the delay switches between the back and the front camera. The phone must have a camera on that side.

## Gotchas

- The video is held in memory only and is gone when you leave the screen. To keep a lift and get its bar path, film it with **Record** instead. See [Film a lift](/help/bar-trace/film-a-lift/).
- Pick a delay a little longer than your set takes to finish, or you will be watching the end of the rep while you are still lifting.
- It is a quick look for you, not footage of record. The picture is smaller and less smooth than a clip you record.

:::note[Android]
Android works the same way, with the same four delays and a front and back camera button.
:::
