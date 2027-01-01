---
title: Share a lift with the bar path
description: Make a video of an analysed lift with the bar path, the grade and your stats burned in, and send or save it anywhere.
covers:
  - shared/ios/App/Features/BarPath/Share/ShareClipView.swift
  - shared/ios/App/Features/BarPath/Share/ShareClipComposer.swift
  - shared/ios/App/Features/BarPath/Share/ShareOverlayLayers.swift
  - shared/ios/App/Features/BarPath/BarPathPlayerView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/ShareCrop.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/ShareChoices.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/share/ShareClipScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/share/ShareClipComposer.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/barpath/ShareChoices.kt
  - shared/ios/App/Features/BarPath/Share/ShareFrameRenderer.swift
  - shared/ios/App/Features/BarPath/Share/ShareGIFExporter.swift
  - shared/ios/App/Features/BarPath/Share/ShareIntroCard.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/ShareTheme.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/ShareIntroTiming.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/ShareGIFPlan.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/ShareStyleCopy.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/share/ShareGifExporter.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/barpath/share/ShareIntroCard.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/barpath/ShareTheme.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/barpath/ShareIntroTiming.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/barpath/ShareGIFPlan.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/barpath/ShareStyleCopy.kt
verified_for: "1.8"
since: "1.8"
---

Share Video turns an analysed lift into a short video: your footage with the bar path drawn on it in phase colours, your stats, and the grade as a big letter. The watermark is part of the picture, so it travels wherever you post it.

## Make the video

1. Open the **Bar Trace** tab and tap a lift.
2. Tap **Share Video** on the result screen.
3. Pick a format: <!-- until 1.11 -->**9:16 Story** for stories and reels, or **1:1 Square** for feeds and messages.<!-- /until --><!-- since 1.11 -->**9:16 Story** for stories and reels, **4:5 Post** (Pro) for a taller feed post, or **1:1 Square** for feeds and messages.<!-- /since -->
4. Switch on what to show: **Show weight**, **Show bar speed**, **Show grade**. If your clip was filmed at a high frame rate, **Slow motion (0.5x)** appears too.
5. <!-- until 1.11 -->Tap **Create video**. When it says "Your video is ready", tap **Share Video** to send it or save it from the share sheet.<!-- /until --><!-- since 1.11 -->Tap **Share Video**. The video renders, then the share sheet opens so you can send it or save it.<!-- /since -->

The preview shows the layout before you render. Change any option and the finished video is thrown away<!-- until 1.11 -->, so tap **Create video** again.<!-- /until --><!-- since 1.11 --> and the next tap renders a new one. If you close the share sheet, tap **Share Video** to open it again without rendering.<!-- /since -->

A clip of a made single, filmed from a logged set, that set your record gets a **NEW PR** badge. A miss, or a tie of your best, never does.

<!-- since 1.11 -->

## 4:5, themes and the intro card (Pro)

Without Pro these show a lock, and tapping one opens the Pro offer.

- **4:5 Post** is the third format, between Story and Square.
- **Theme** changes the look of the stats panel and its text: **Classic** (the free look), **Black**, **Chalk** or **Steel**. On a clip without phase colours it also changes the colour of the bar path. Phase colours and the grade letter's colour stay the same.
- **Intro card** opens the video with a card showing the lift, the weight (when **Show weight** is on) and your gym's name, if you have set one. It lasts up to a second and a half and is gone before the lift starts. It needs a second of video before the lift. When there is less, the switch is off and says so, so leave some setup in the clip.

## Export a GIF (Pro)

1. Set the format, theme and stats as you would for a video.
2. Tap **Export GIF**. The share sheet opens when the GIF is ready.
3. If you close the share sheet, tap **Share GIF** to open it again.

A GIF loops and has no sound. It keeps the format, theme, bar path, stats, grade, your gym's logo and the watermark. It has no ghost, slow motion, intro card or end card, and it keeps only the last 6 seconds of a longer lift.

To export a GIF from Ghost mode, switch **Show ghost** off first. If the app says the clip is too detailed for a GIF, export a video instead.

<!-- /since -->

## What the app remembers

The format, weight, speed, grade and slow-motion choices are saved on the phone and open the same way on the next clip.<!-- since 1.11 --> So are the theme and the intro card.<!-- /since --> One exception: when the tracker lost the bar for much of a clip, bar speed and the grade start switched off whatever you saved, because a video cannot carry that caveat. You can switch them on.

Slow motion is only offered for clips filmed at about 100 frames per second or more.

## Free and Pro

Sharing is free. With Pro, your gym's logo goes in the top corner<!-- until 1.11 --> and your gym card closes the video<!-- /until -->. See [Gym Branding](/help/more/gym-branding/) to set it up. Without Pro the video carries the Barforge Weightlifting watermark only.<!-- since 1.11 --> Pro also adds the 4:5 format, the Black, Chalk and Steel themes, the intro card and GIF export. If Pro ends, your videos go back to the free look.<!-- /since -->

:::note[Android]
Android has the same screen, formats and options, and it also remembers your choices. Its share sheet is Android's own.
:::
