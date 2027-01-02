---
title: "Update available: the card on Train"
description: "When the App Store or Google Play has a newer version, a card on Train says so. You choose when to update."
covers:
  - shared/ios/Core/Sources/BarforgeCore/Domain/AppUpdate.swift
  - shared/ios/App/Features/Train/Dashboard/AppUpdateCard.swift
  - shared/ios/App/App/AppStoreLookup.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/AppUpdateCard.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/service/PlayAppUpdate.kt
verified_for: "1.11"
since: "1.11"
---

When a newer version is in the store, Train shows **Update available**. The app asks the store at most once a day. It never forces an update, and the card never appears during a workout.

- **iPhone:** tap **Update** to open the App Store.
- **Android:** tap **Update**. Google Play asks you to confirm and downloads the update while you keep using the app. Then tap **Restart**.

Tap **Not Now** to hide the card for that version. It comes back only when a newer one is out.

Your training log stays on your device when you update.
