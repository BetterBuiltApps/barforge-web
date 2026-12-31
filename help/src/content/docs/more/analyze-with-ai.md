---
title: Analyze with AI
head:
  # Same subject as /help/start/analyze-with-ai/, which is the page search should show. This address stays because it is linked.
  - tag: link
    attrs:
      rel: canonical
      href: https://barforgeweightlifting.com/help/start/analyze-with-ai/
description: Export your own training log as one file, choose what goes in, and ask an AI assistant questions about it.
covers:
  - shared/ios/App/Features/Me/AnalyzeWithAIView.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/AnalyzeWithAIScreen.kt
  - shared/contracts/ai-export.schema.json
verified_for: "1.8"
since: "1.8"
---

Analyze with AI turns your log into one file you can attach in ChatGPT, Claude or Gemini, then ask questions about your own training. It is a **Pro** feature. The CSV export beside it stays free.

The file is made on your phone. It only leaves when you share it yourself, and the app never sends it anywhere.

## Open it

1. Open **Locker** and tap **Analyze with AI**, the row under Explore features.

The same screen is also under **Settings**, **Data & Privacy**, next to Export Data (CSV) on iPhone. A tip on **Gains** and on **What is moving your lifts** points to it once you have finished ten sessions, and you can reach it from **Explore features** too. Without Pro, the screen shows a notice that leads to the Pro screen, and the share button stays off.

:::note[Android]
On Android, CSV export and import are in the **Data & Privacy** section of Settings. **Analyze with AI** is in Data & Privacy.
:::

## Choose what goes in

- **Range** picks the window of sessions, bodyweight, reflections and bar path. Your records, your program and Strength Drivers are always the latest.
- **Injuries and pain** is off until you turn it on.
- **Your name** is off until you turn it on.

Session notes and reflections go in as you wrote them. Videos and Health readings are never in the file.

## Share the file and ask

1. Wait for **Preparing your file** to finish, then tap **Share** and send the file to your AI app, or save it.
2. Attach it in the assistant.
3. Ask a question. Under **Then ask** the screen lists a few starter questions: tap one to copy it.

The file explains each of its fields to the assistant, so you can also ask in your own words.

:::tip
An AI assistant can be wrong. Treat what it says as an idea to check, not coaching advice, and ask it to show which sessions it used.
:::
