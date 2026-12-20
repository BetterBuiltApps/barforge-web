---
title: Ask an AI about your training
description: Export your log as one file, attach it in ChatGPT, Claude or Gemini, and ask questions about your own numbers.
covers:
  - shared/ios/App/Features/Me/AnalyzeWithAIView.swift
  - shared/ios/App/Features/Me/DataPrivacySettingsView.swift
  - shared/ios/App/App/AIExportGatherer.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/AIExport/AIExportBuilder.swift
  - shared/contracts/ai-export.schema.json
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/AnalyzeWithAIScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/data/aiexport/AIExportGatherer.kt
verified_for: "1.8"
since: "1.8"
---

**Analyze with AI** turns your training log into one file that an AI assistant can read. Attach it in ChatGPT, Claude or Gemini and ask about your own training: which lifts are moving, what your misses have in common, what a realistic next target is. It is part of Pro. The CSV export stays free.

## Make the file

1. Open **Locker** and tap **Analyze with AI**. (It is also under **Settings**, then **Data & Privacy**, and in **Explore features**. A tip on **Gains** and on **What is moving your lifts** points to it once you have finished ten sessions.) Without Pro, the screen shows a notice that leads to the Pro screen, and the share button stays off.
2. Pick a range: **Last 12 weeks**, **Last year** or **All time**. Your sessions, bodyweight, reflections and bar-path results come from that window. Your records, your current program and Strength Drivers are always the latest.
3. Choose what else to include (both are off each time you open the screen):
   - **Injuries and pain**: your injuries, their notes and your pain check-ins. While it is off, the file has no injury or pain data at all.
   - **Your name**.
4. Wait for **Preparing your file** to finish, then tap **Share** and send the file where you want it, for example to Files or straight into the assistant's app. It is named `barforge-data-` followed by today's date.

## Ask a question

Attach the file in a new chat and ask a question. The screen offers three starter questions; tap one to copy it, then paste it into the chat. You can also ask in your own words: the file explains every field to the assistant, including that weights are in kilograms and which sets were warm-ups.

Good questions name a lift or a period and ask for numbers, for example "How has my snatch moved since September, and what changed in my training around the best weeks?" Ask the assistant to cite dates and weights so you can check its answer against your log.

An assistant can be wrong. Treat what it says as a second opinion, not coaching, and talk to a professional about anything that hurts.

## What is in the file

- Your profile basics: sex, birth year (never the full date), bodyweight, weight class, experience and your display unit.
- Your gyms, every personal record and rep record, and a per-lift summary.
- Every session in the range with its sets: weight, reps, made or missed, RPE, the miss reason you tagged, and your session notes.
- Your current program's schedule, your bodyweight entries, your weekly reflections, completed and planned meets, and the Strength Drivers summary.
- Bar-path results as numbers only: the grade and the bar speeds.

Videos, photos and Apple Health or Health Connect readings are never in the file.

## Privacy

The file is made on your phone and only leaves it when you share it. We never receive it. Once you send it to an assistant, that service's own privacy terms apply to what you sent.

:::note[Android]
On Android the file goes through the Android share sheet, so you can send it to Drive, Files or any assistant app. Everything else is the same.
:::
