---
title: Share a lift with the bar path
description: Make a video of an analysed lift with the bar path, the grade and your stats burned in, and send or save it anywhere.
covers:
  - shared/ios/App/Features/BarPath/Share/ShareClipView.swift
  - shared/ios/App/Features/BarPath/Share/ShareClipComposer.swift
  - shared/ios/App/Features/BarPath/Share/ShareOverlayLayers.swift
  - shared/ios/App/Features/BarPath/Share/ShareEndCard.swift
  - shared/ios/App/Features/BarPath/BarPathPlayerView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/ShareCrop.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/ShareChoices.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/share/ShareClipScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/share/ShareClipComposer.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/barpath/ShareChoices.kt
verified_for: "1.8"
since: "1.8"
---

Share Video turns an analysed lift into a short video: your footage with the bar path drawn on it in phase colours, your stats, and the grade as a big letter. The watermark is part of the picture, so it travels wherever you post it.

## Make the video

1. Open the **Bar Trace** tab and tap a lift.
2. Tap **Share Video** on the result screen.
3. Pick a format: **9:16 Story** for stories and reels, or **1:1 Square** for feeds and messages.
4. Switch on what to show: **Show weight**, **Show bar speed**, **Show grade**. If your clip was filmed at a high frame rate, **Slow motion (0.5x)** appears too.
5. Tap **Create video**. When it says "Your video is ready", tap **Share Video** to send it or save it from the share sheet.

The preview shows the layout before you render. Change any option and the finished video is thrown away, so tap **Create video** again.

A clip of a made single, filmed from a logged set, that set your record gets a **NEW PR** badge. A miss, or a tie of your best, never does.

## What the app remembers

The format, weight, speed, grade and slow-motion choices are saved on the phone and open the same way on the next clip. One exception: when the tracker lost the bar for much of a clip, bar speed and the grade start switched off whatever you saved, because a video cannot carry that caveat. You can switch them on.

Slow motion is only offered for clips filmed at about 100 frames per second or more.

## Free and Pro

Sharing is free. With Pro, your gym's logo goes in the top corner and your gym card closes the video. See [Gym Branding](/help/more/gym-branding/) to set it up. Without Pro the video carries the Barforge Weightlifting watermark only.

:::note[Android]
Android has the same screen, formats and options, and it also remembers your choices. Its share sheet is Android's own.
:::
