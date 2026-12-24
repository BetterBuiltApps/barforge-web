---
title: Race a ghost
description: Draw the bar path from another of your lifts over a clip and see where the two differ.
covers:
  - shared/ios/App/Features/BarPath/BarPathCompareView.swift
  - shared/ios/App/Features/BarPath/BarPathPlayerView.swift
  - shared/ios/App/Features/BarPath/BarPathNumbersSection.swift
  - shared/ios/App/Features/BarPath/GhostReader.swift
  - shared/ios/App/Features/BarPath/GhostTraceView.swift
  - shared/ios/App/Features/BarPath/Share/ShareClipView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/GhostOverlay.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/GhostOverlayCopy.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/compare/BarPathCompareScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/compare/BarPathCompareViewModel.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/compare/GhostReader.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/compare/GhostTraceOverlay.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/player/PlayerCards.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/share/ShareClipScreen.kt
verified_for: "next"
since: "next"
---

A ghost is the bar path from another of your clips of the same lift, drawn over the video you are watching. Your lift shows as usual, and the ghost is a dashed blue line with a ring the size of the plate. Both start from where the lift starts and run at their real speed, so a quicker lift finishes first. It is a **Pro** feature.

Only the ghost's bar path is drawn, not its video.

For a clean and jerk, both clips line up on the clean, so the ghost follows the clean. If only the jerk is found in both, it follows the jerk.

## Before you start

- Analyse at least two clips of the same lift, and tag both with that lift.
- Film from the side, with 45 cm plates on the bar in both clips. The app measures from the plate, so a smaller plate gives the wrong size. A camera that was not side-on makes forward and back movement look smaller than it was. See [Filming](/help/bar-trace/filming/).

## Open it from one clip

1. Open the **Bar Trace** tab and tap a lift.
2. Under **Breakdown**, tap **Ghost**. The button shows when the lift is tagged and you have another clip of it.
3. Tap play.

Without Pro, the button has a lock and opens the Pro offer.

You can also [compare two lifts](/help/bar-trace/compare/) and switch from **Side by side** to **Ghost** at the top. The newer clip then plays, with the older one as the ghost.

## Which ghost opens

When you tap **Ghost** on a clip, the app picks:

1. Your best at this weight: the fastest of your other clips of the lift within about 10% of this load, by peak speed.
2. If there is none, your heaviest clip of the lift.

Archived clips, clips where the tracker lost the bar and clips with no plate scale are left out. A clip filmed after this one can be the ghost. The line under the video says which lift it is and why, with its date and weight.

## Change what you see

- **Change ghost:** pick another clip of the lift.
- **Flip ghost:** mirror the ghost. If you filmed the two lifts from opposite sides, the app flips it for you when it can tell which way you faced. When it cannot, it says so. Flip the ghost if it runs backwards.
- **Swap:** the ghost becomes the video, and the video becomes the ghost.
- **Side by side** (at the top): go back to the two videos.

Your changes are not saved for next time. When the weights differ, speed is shown but not judged.

## Share it

1. In Ghost mode, tap **Share**.
2. Leave **Show ghost** on. The video then has the dashed path and a line with the ghost's date and weight.
3. Make the video as usual. See [Share a lift with the bar path](/help/bar-trace/share-the-lift/).

The ghost is only offered when you open Share Video from Ghost mode. The app remembers your **Show ghost** choice.

## When there is no ghost

The screen shows one of these lines instead.

| What it says | What to do |
|---|---|
| Tag this lift to race a ghost. | Tag the clip with its lift. |
| Film another one of this lift to race a ghost. (The app names the lift.) | Analyse another clip of the same lift. A clip that is archived, poorly tracked or has no plate scale does not count. |
| Tag the lift on both clips to race a ghost. | Tag both clips. |
| A ghost needs two clips of the same lift. | Pick clips of one lift. A power snatch and a snatch count as different lifts. |
| One of these clips has no plate scale, so the ghost can't be sized. | Re-analyse that clip from its result screen. |
| The tracker lost the bar in one of these clips, so the ghost would be wrong. | Pick a different clip, or film again with the plate in clear view. |
| Couldn't find where one of these lifts starts, so there's nothing to line up. | Pick a clip that shows the whole lift. A bar that barely rose cannot be lined up. |
| Couldn't find the same movement, the clean or the jerk, in both of these clips, so there's nothing to line up. | Pick clips that both show the clean, or both show the jerk, from the start of the movement. |
| These clips don't measure the same. | Check the plates. The ghost needs 45 cm plates in both clips. |
| The ghost falls outside today's clip. | Pick another ghost, or a clip that shows more of the lift. |

## iPhone and Android

Ghost works the same way on both.
