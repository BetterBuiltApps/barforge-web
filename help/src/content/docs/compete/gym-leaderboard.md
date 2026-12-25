---
title: Gym leaderboard
description: Compare your snatch, clean and jerk and total with your gym by QR code or file, with no account and no server.
covers:
  - shared/ios/App/Features/Tools/ToolsHubView.swift
  - shared/ios/App/Features/Tools/GymBoard/GymBoardView.swift
  - shared/ios/App/Features/Tools/GymBoard/GymBoardEntryView.swift
  - shared/ios/App/Features/Tools/GymBoard/GymBoardScanView.swift
  - shared/ios/App/Features/Tools/GymBoard/GymBoardImportSheet.swift
  - shared/ios/App/Features/Tools/GymBoard/GymBoardModel.swift
  - shared/ios/App/App/Repositories/GymBoardRepository.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/GymBoard.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Sharing/GymBoardCodec.swift
  - weightlifting/ios/WeightliftingDomain/Sources/BarforgeWeightliftingDomain/Domain/Sport/Weightlifting/WeightliftingProfile.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/ToolsHubScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/gymboard/GymBoardScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/gymboard/GymBoardEntryScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/gymboard/GymBoardScanScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/gymboard/GymBoardImportSheet.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/gymboard/GymBoardViewModel.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/interop/ImportCoordinator.kt
verified_for: "1.11"
since: "1.11"
---

The Gym Leaderboard compares your lifts with other people at your gym. It is free and needs no account. Each person shares their numbers as a QR code or a small file, and the board they build is kept only on their own phone.

Open **Tools**, then **Gym Leaderboard** under **Gym**.

## Add yourself

1. Tap **My Entry**.
2. Type a **Nickname**. It starts empty, and it does not have to be your real name. Other people see up to 24 characters.
3. Check **My lifts**. These are your snatch and clean and jerk PRs, the same ones behind your total on the Me tab. You cannot edit them here. If one is wrong, fix the PR.
4. If you want to be ranked by Sinclair, turn on **Include bodyweight and sex** and type your bodyweight. It is off unless you turn it on. Your sex comes from your profile.

Your code appears once you have a nickname and at least one of those two PRs. Without them the screen says **Add a nickname to share** or **Log a PR first**.

Your own row is on your board, marked **You**, and follows your PRs as they change. Other people's copies of your numbers do not change until you share them again.

## Scan a gym mate's code

1. Ask them to open **My Entry** and show you their code.
2. On your board, tap **Scan a Code** and allow the camera if asked.
3. Point the camera at their code. Use this screen, not your phone's camera app.
4. Check the confirm screen, then tap **Add 1**.

The camera only reads the code. Nothing is recorded or saved, and a link inside a code is never opened. If camera access is off, turn it on in your phone's Settings, or add a file instead.

## Send your entry as a file

On **My Entry**, tap **Send as a File** and send it however you like. The file is called `barforge-leaderboard.json`.

## Add a file someone sent you

1. Save the file to your phone first: to **Files** on iPhone, or **Downloads** on Android. Tapping it in a message does not add it.
2. Open the Gym Leaderboard and tap **Add From a File**.
3. Pick the file, check the confirm screen, then tap the **Add** button.

:::note[Android]
If you share a leaderboard file into Barforge from another app, nothing is added. The app tells you to open the Gym Leaderboard and use **Add From a File**.
:::

## Read the confirm screen

Nothing is stored until you tap **Add**. Each person shows one of these:

| It says | What it means |
|---|---|
| **New** | They are not on your board yet. |
| **Update: 180 kg to 185 kg** | A newer or changed entry under a name you already have. |
| **Already up to date** | You have the same numbers, or newer ones. |
| **This is you** | The name matches your nickname. A file or code never changes your row. |
| **Blocked** | You blocked that name. |

The board tells people apart by nickname only, ignoring capitals and extra spaces. Two people called Sam need different nicknames. If someone changes their nickname, they get a second row and you remove the old one.

## Share the whole board

One person can keep the gym's board and pass it on. Open the board menu (the dots at the top), tap **Share Board**, read the warning, then tap **Send Board**. This sends everyone on your board, including any bodyweights they shared. Your own entry goes too if you have a nickname.

Blocked names and entries above the world record are left out. A file holds 100 entries, so from a bigger board only the newest entries are sent, and the screen says so. Your board holds up to 200 other people.

## Rank the board

Use **Rank by** to choose **Total**, **Snatch**, **Clean & Jerk** or **Sinclair**. The highest is first and ties share a place. Anyone without the number you chose is listed below, under **No total yet** or **No bodyweight shared**.

Tap a row to see that person's lifts. Each row also shows the date it was shared and whether it came from a **QR code** or a **File**. Weights show in your own units.

## What is shared, and what is not

Your code and your file hold:

- your nickname
- the date you shared it
- your snatch and clean and jerk PRs
- your bodyweight and sex, only if you turn them on

They never hold your real name (unless you type it as your nickname), birthday, age, photo, gym, or any account or device ID. Barforge has no server for this and receives none of it.

Anyone who gets your entry can keep it and pass it on. You cannot take it back. Anyone who can see your code on screen can scan it.

### Under 18

If the birthday on your profile says you are under 18, the bodyweight switch is hidden and no bodyweight or sex is sent. If your profile has no birthday, leave the switch off if you are under 18.

## Numbers can't be checked

Numbers come from each lifter's phone, and Barforge can't check them. Treat the board as friendly gym bragging, not an official result.

The one check is for impossible numbers. A snatch, clean and jerk or total above the world record (or the world standard, where no record is set yet) is kept but not ranked. It is listed under **Above the world record**. With bodyweight and sex shared, the app compares against that weight class. Without them, it compares against the highest mark in any class. Equalling the record still ranks.

## Remove or block someone

Tap their row, then choose:

- **Remove**: deletes the row. You can add them again later.
- **Remove and Block**: deletes the row and refuses that name from now on. To undo it, open the board menu, then **Blocked names**, then **Unblock**.

Blocking works by name, so someone who picks a new nickname gets past it.

**Clear Board** in the menu removes everyone else. Your nickname, your bodyweight and your blocked names stay.

## New phone and erasing

The board stays on this phone. It does not sync, it is not in your phone's backup, and it is not in your CSV export or Analyze with AI. A new phone starts with an empty board.

To move it, use **Share Board** to send it to yourself. On the new phone, set your nickname under **My Entry** first, so your old entry is not added as someone else, then use **Add From a File**. Your blocked names and typed bodyweight do not move, and only the entries that fit in one shared file do.

**Erase all my data** deletes the board too. You find it under **Me**, then **Settings**, then **Data & Privacy**.
