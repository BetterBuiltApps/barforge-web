---
title: "Get started with the weightlifting app"
description: "Set up Barforge Weightlifting, the weightlifting app for the snatch and clean & jerk: the tabs, your first session and what is free."
covers:
  - Docs/FEATURES.md#Onboarding
  - Docs/FEATURES.md#The Build tab
  - shared/ios/App/Features/Onboarding/OnboardingFlowView.swift
  - shared/ios/App/App/RootTabView.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/onboarding/OnboardingFlowScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/RootTabView.kt
verified_for: "1.5"
---

Barforge Weightlifting is a training companion for competitive weightlifting. It helps you plan a session, log every set, film a lift and trace the bar, and keep track of your records. This page covers the first launch and where things live.

These guides cover Barforge Weightlifting on iPhone and on Android. Where the two differ, a note says so.

<video controls playsinline preload="none" poster="/help/videos/v2/L4-poster.webp" width="300" aria-describedby="L4-desc">
  <source src="/help/videos/v2/L4.mp4" type="video/mp4">
  <track kind="captions" src="/help/videos/v2/L4.vtt" srclang="en" label="English" default>
</video>

<p id="L4-desc"><em>Video, 13 seconds, with narration and captions. Units, bar, experience, current bests. 16 or older, or a guardian agrees.</em></p>

## What you will see the first time

The first time you open the app, a short setup walks you through a few screens. Almost everything is optional, and you can change any answer later in Settings.

1. **Units.** Choose kilograms or pounds. Kilograms are the competition standard. Pounds work everywhere too. See [Units and your data](/help/start/units-and-data/) for how this works.
2. **Your Numbers.** Pick your bar (men's 20 kg or women's 15 kg), your experience level, and optionally your bodyweight. This sets your starting bar, your warm-up sets, and how programs scale.<!-- since next --> Experience starts on Beginner until you choose.<!-- /since --> Bodyweight is also used for your Sinclair score, a number that lets lifters of different sizes be compared.<!-- since 1.5 --> If you chose pounds, the men's choice is the 45 lb bar and the women's choice is the <!-- /since --><!-- until next -->15 kg bar<!-- /until --><!-- since next -->35 lb bar, which loads in whole pounds<!-- /since --><!-- since 1.5 -->. The bar choice also sets men's or women's scoring for your Sinclair and weight classes.<!-- /since -->
3. **Current bests (optional).** Enter your current best lifts if you know them. Programs use these to work out percentages. Skip any you are unsure of. You can add records later, or set them in a session.<!-- since next --> If you don't know a best, tap **I don't know it** under that lift, then enter a weight you can lift and how many reps (2 to 10). Barforge works out a starting max from it and uses it to set your weights. It is not saved as a PR, it doesn't show on your PR board, and your first real record replaces it. It isn't offered for the snatch or the clean and jerk.<!-- /since --><!-- since next --> Then comes [Set Up More](#set-up-more), which is optional.<!-- /since -->
4. **<!-- until 1.8 -->Locked and Loaded.<!-- /until --><!-- since 1.8 -->You're set up.<!-- /since -->** The last screen <!-- since 1.8 -->suggests three things to try this week (see below) and <!-- /since --><!-- until 1.8 -->lists the tabs and <!-- /until -->asks for one confirmation: tick the box that says you are 16 or older, or that a parent or guardian is agreeing on your behalf. <!-- until 1.8 -->The Start training button stays off until you do.<!-- /until --><!-- since 1.8 -->Both buttons stay off until you do, and a line says "Tick the box above to start."<!-- /since --> Weightlifting carries a risk of injury, so this screen also shows a short safety note, with the Terms and Privacy Policy one tap away.

If you tap Skip on an earlier screen, you keep anything you already entered and jump to the last screen. You still need to tick the box there.

<!-- since 1.5 -->

:::note[Android]
On Android the Back gesture steps back one screen during setup, keeping what you typed. If you go back to Current bests and fix a number, the new number replaces the old one, and clearing a box removes that starting PR.
:::

<!-- /since -->

The app does not ask for any permissions up front. Camera, notifications and similar requests appear later, at the moment you use a feature that needs them.

<!-- since next -->

## Set Up More

After Current bests, one screen lets you set up the rest before your first workout. Every row is optional: open the ones you want, come back, and tap **Let's Go**.

| Row | What it opens |
|---|---|
| **Gym and plates** | your equipment, bar and plates. Workouts only use what you have. |
| **Training and warm-ups** | the rest timer, warm-up ramps and how custom workouts are built |
| **Apple Health** (**Health Connect** on Android) | sharing workouts and bodyweight. On Android the row shows only where Health Connect is available. |
| **Calendar** | putting your training days on your calendar |

You can change all of this later in the app. On your home screen the app is named **Barforge WL**, so the name is not cut off.

<!-- /since -->

<!-- since 1.8 -->

## Three things to try this week

On a new install, the last setup screen is called "You're set up." and lists three free things worth trying in your first week. The list is the same on iPhone and Android:

- **Build around how you feel.** Say how much energy you have and what is sore, and Build My Workout makes today's session and says why. See [Build a workout](/help/train/build-a-workout/).
- **Film a lift, get a grade.** Bar Trace draws the bar path and names one thing to fix. Three a month are free. See [Film a lift](/help/bar-trace/film-a-lift/).
- **Train around a sore spot.** Log a sore knee or shoulder in Body and every workout trains around it. See [Train around an injury with Body](/help/more/body/).

After you tick the box you have two buttons:

- **Build Today's Workout** finishes setup and opens Build My Workout. If you have already picked a program and it has a session for today, the button reads **Start Today's Program** and starts that session instead. The list above still describes Build My Workout.
- **Go to Train** finishes setup and leaves you on the Train tab.

You only see this screen on a new install. Anything you skip is still in **Explore features** in the Locker (see [Explore features and tips](/help/more/explore-features/)).

<!-- /since -->

<!-- since next -->

## Pick a program

If you have never started a program, the Train tab has a **Pick a Program** button. Tap it to see the programs and start one. To train today without a program, tap **Build** instead.

<!-- /since -->

## The tabs

Along the bottom of the screen you will find:

- **Train.** Your home screen. It shows what is waiting for you today, your week, recent records, and shortcuts to programs, your PRs, your Log Book (a history of every session) and the exercise library. This is where you log sets.
- **Bar Trace.** Film a lift and the app traces the path of the bar so you can see what went wrong and what to fix.
- **Build** (the plus button in the middle). The one place to start something new. See below.
- **Tools.** Offline calculators and helpers: warm-ups, training percentages, plate loading, a kg and lb converter, a one-rep-max estimator and strength ratios.<!-- since 1.6 --> The exercise library and a hand care guide are there too.<!-- /since --> Some meet-day tools are Pro.
- **Locker.** Your profile, your gyms and plates, your level and streak, and Settings.

## Starting something new with Build

Build is a button that sits in the tab bar. Tap it from any tab and a small menu opens with two choices:

- **Build My Workout.** A workout made around how you feel today.
- **Start a Program.** Follow a structured plan over several weeks.

If you already have a session open, the menu leads with a way back into it. Starting something new then asks whether to keep the open workout paused or discard it, so you never lose work by accident.

:::tip
Your first session is a good time to follow [Log a session](/help/train/log-a-session/).
:::
