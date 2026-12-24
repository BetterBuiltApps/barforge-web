---
title: Grade a friend's lift
description: Film or import someone else's lift and send them a card with their bar path, grade and peak bar speed. Free, and it stays out of your records.
covers:
  - shared/ios/App/Features/BarPath/BarPathHomeView.swift
  - shared/ios/App/Features/BarPath/BarPathCaptureView.swift
  - shared/ios/App/Features/BarPath/CameraCaptureView.swift
  - shared/ios/App/Features/BarPath/FriendLiftResultView.swift
  - shared/ios/App/Features/BarPath/FriendLiftShareCard.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/FriendLift.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/FriendLiftCopy.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/ui/BarTraceHomeScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/ui/PlateSeedScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/ui/PlateSeedViewModel.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/ui/CameraCaptureScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/ui/FriendLiftResult.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/share/FriendLiftShareCard.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/barpath/FriendLiftCopy.kt
verified_for: "next"
since: "next"
---

Grade a Friend's Lift rates someone else's lift on your phone and gives you a picture to send them. It is free. It never uses one of your monthly analyses, never counts toward your records or your own analyses, and is never added to your log.

Ask before you film someone.

## Start from the Bar Trace tab

1. Open the **Bar Trace** tab and tap **Grade a Friend's Lift**.
2. Choose **Record** to film the lift, or **Import** to pick a clip you already have. Film side-on with the whole bar in frame, as described in [Filming](/help/bar-trace/filming/).
3. Trim the clip if you need to. On the screen where you circle the plate, **Someone else's lift** is already on.
4. Pick the lift and the weight, circle the plate and run the analysis.

## Or use the switch

If you have already tapped **Record** or **Import** for a clip that turns out to be someone else's, switch on **Someone else's lift** on the screen where you circle the plate.

When your three free analyses for the month are used up, **Record** and **Import** are locked. Start from **Grade a Friend's Lift** instead. If you switch **Someone else's lift** off, the clip counts as your own again, with the usual limit.

The switch is not there when you film a set from a workout, or when you re-analyze one of your clips.

## What the card shows

The card is a 4:5 still picture with:

- A frame from the clip with the bar path drawn on it, in phase colours when the app finds the lift's phases.
- The lift and the weight, in your unit.
- The grade, and the peak bar speed. A lift you did not tag gets a path score only.
- The Barforge Weightlifting logo and the link to get the app.

It has no name and no date. The grade is always marked at the Standard level: your own grading level, mobility settings and injuries are not applied to someone else's lift.

If the tracker lost the bar for much of the clip, there is no grade or speed, and the screen says why. Film it again side-on with the whole bar in frame.

## Send it

Tap **Share Card** to send the picture from your phone's share sheet, with a short message and the link. **Grade Another** starts over, and **Done** closes the screen.

## What is kept

The app does not save the result. Closing the screen discards it, along with the app's copy of the clip, so share the card first.

Your phone's own copy is different:

- A clip you record inside the app is still saved to your Photos on iPhone, or your gallery on Android 10 and newer, like any recording. Delete it there if your friend would rather you did not keep it.
- A clip you imported stays where it was.

:::note[Android]
On Android 9 and older, a clip recorded in the app is not copied to your gallery.
:::
