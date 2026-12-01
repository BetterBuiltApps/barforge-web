---
title: Put your sessions in your calendar
description: Sync your next two weeks of program sessions and your planned meets to your calendar, or add a whole program once as an .ics file.
covers:
  - shared/ios/App/Features/Me/CalendarSettingsView.swift
  - shared/ios/App/App/CalendarSyncService.swift
  - shared/ios/App/App/CalendarSyncDriver.swift
  - shared/ios/App/App/Ports/CalendarPort.swift
  - shared/ios/App/Features/Train/Sharing/ProgramCalendarFile.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/CalendarSync/CalendarSyncPlanner.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/CalendarSync/ICSWriter.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/CalendarSettingsScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/data/calendarsync/CalendarSyncService.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/programs/ProgramCalendarFile.kt
verified_for: "next"
since: "next"
---

Calendar sync puts the sessions of the program you are running into your calendar, so your training sits next to the rest of your week. It is free, and it is off until you turn it on.

## Turn it on

1. Go to **Settings** and tap **Calendar**.
2. Turn on **Add sessions to Calendar**.
3. Allow full access to your calendar when you are asked. The app needs full access so it can move or remove the events it wrote; it never changes any other event.

The app makes a calendar of its own called **Barforge Weightlifting Training**. On iPhone it goes in your default calendar account, so with iCloud it also shows on your Mac and iPad.

## What goes in

- **The next 14 days of sessions.** Each one sits at your usual training time and lasts about as long as the day's work. The title is the day's name, and the notes list the program, the week, the main lifts and a link that opens the app.
- **Planned meets**, as all-day events, however far away they are. Turn off **Include planned meets** if you do not want them.
- **No alerts**, unless you pick a **Reminder**: 15 minutes, 30 minutes or 1 hour before each session.

The two weeks roll forward: each time you open the app, the next day is added.

## It follows your plan

When you skip a day, move a missed session, merge it into another day, finish a session, or start or end a program, the calendar changes to match the next time the app is open. A skipped day's event is removed; a moved day's event moves. Sessions that are already past stay in your calendar as a record.

If you edit an event in your calendar app, your edit stays until that day's plan changes.

Change **Usual training time** (6 PM to start with) and every upcoming session moves to the new time.

## Turn it off

Turn off **Add sessions to Calendar**. Every event the app added is removed, along with its calendar, and the screen tells you how many were removed.

## Add a whole program once instead

If you would rather not sync, open a program, tap the share button, and choose **Add to Calendar (.ics)**. You get a calendar file with every day of the program at your usual training time. Open it with Calendar (or send it to yourself) to import it. The program you are running uses its real dates; any other program is dated as if you started it today. An imported file does not change when your plan does.

## Privacy

Your sessions go to your own calendar and your own calendar account, never to us. The app keeps a small list of the events it wrote on this device only, so it can update them; it is not backed up or synced.

:::note[Android]
On Android you choose where sessions go: a new **Barforge Weightlifting Training** calendar on the phone (the default), or any calendar you can write to, such as your Google calendar. The app asks for permission to read and write your calendars. Turning sync off removes only the events the app wrote, and removes the calendar only if the app made it.
:::

:::note[Barforge Powerlifting]
Barforge Powerlifting has the same feature, with a **Barforge Powerlifting Training** calendar. Its events have no link that opens the app.
:::
