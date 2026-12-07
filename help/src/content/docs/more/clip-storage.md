---
title: iCloud clip storage
description: Keep your filmed Bar Trace clips in iCloud so they follow you to a new iPhone, and what Android does instead.
covers:
  - shared/ios/App/Features/Me/DataPrivacySettingsView.swift
  - shared/ios/App/Features/BarPath/Cloud/ClipSyncService.swift
  - shared/ios/App/Features/BarPath/BarPathPlayerView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/BarPath/ClipSyncPolicy.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/DataPrivacyScreen.kt
verified_for: "next"
since: "next"
---

Your lift history syncs through iCloud, but clips are large video files, so syncing them is a separate choice. It is free and off by default.

## Turn it on (iPhone)

1. Open **Locker**, then **Settings**, then **Data & Privacy**.
2. Under **Storage**, next to **Bar path clips** (which shows how much space they use), set **Sync clips to iCloud**.
3. Choose **Wi-Fi only** or **Wi-Fi & Cellular**. **Off** stops uploads.

Clips save to your photo library either way. Sync also uploads them to iCloud so your other devices can play them. Uploads go one at a time, and happen at launch, after you film a clip and when you turn the setting on. A failed upload stops the run and tries again later.

## On another device

Open a clip that is not on that phone. If a cloud copy exists, it shows **Download clip** and "This clip lives in your iCloud account". Without one it says "Video unavailable". Sync only runs while you are signed in to iCloud, and the clips use your iCloud storage.

Erase all my data in Data & Privacy also removes the iCloud copies.

:::note[Android]
There is no cloud sync of clips on Android. Data & Privacy shows how much space **Bar path clips** use, and says your data stays on the device. Bar Trace clips are also copied to your gallery on Android 10 and newer, so you keep the video if you change phones.
:::
