---
title: Plan back from your meet date
description: Enter your meet date and get a countdown, training blocks, a taper, rehearsal habits and a weight class pace laid out for you.
covers:
  - shared/ios/App/Features/Compete/MeetPlannerView.swift
  - shared/ios/App/Features/Compete/MeetPlanInputs.swift
  - shared/ios/App/Features/Compete/BodyweightPaceChart.swift
  - shared/ios/App/Features/Compete/SeasonTimelineCard.swift
  - shared/ios/App/Features/Tools/ToolsHubView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/MeetCountdown.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/MeetTaper.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/SeasonPlan.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/WeightClassPacing.swift
  - weightlifting/ios/WeightliftingDomain/Sources/BarforgeWeightliftingDomain/Domain/Sport/Weightlifting/WeightliftingMeetFormat.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/meet/MeetPlannerScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/meet/MeetPlannerSections.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/competition/MeetCountdown.kt
  - weightlifting/android/domain/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/sport/weightlifting/WeightliftingMeetFormat.kt
  - shared/ios/App/Features/Compete/MeetPlannerForm.swift
  - shared/ios/App/Features/Compete/MeetDatePreviewSection.swift
  - shared/ios/App/Features/Compete/MeetPlannerWeightSection.swift
  - shared/ios/App/Features/Me/AboutDataSources.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/MeetDatePreview.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/CutAudience.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Competition/CutGuidance.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/meet/MeetPlannerViewModel.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/meet/MeetDatePreviewSection.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/meet/MeetPlannerWeightSection.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/meet/BodyweightPaceChart.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/locker/AboutDataSources.kt
verified_for: "1.8"
since: "1.8"
---

Meet Planner works backwards from your competition date. It is a **Pro** feature. Without Pro the tile in Tools shows a lock and the screen offers Pro. Your openers and the day itself are in [Meet Day](/help/compete/meet-day/).

## Plan a meet

1. Open the **Tools** tab, then **Meet Planner** under **Compete**.
2. Enter the **Meet name** and the **Date**.
3. Choose a **Priority**: **A** to peak for it, with the full build-up and the longest taper, **B** for a shorter run-in and taper, or **C** to train through it as a practice meet.
4. Optionally set a **Target class**. Classes follow the sex on your profile.

Everything saves as you type.<!-- since next --> The one exception is a new date for a meet you have already planned, [described below](#move-a-meet-and-see-the-plan-first).<!-- /since --> Opening the screen alone plans nothing.

## What it lays out

- **Countdown:** days and weeks to go.
- **Training blocks:** the programs to run, in order, with their dates. For an A meet that is Strength Phase 1, then Specification Phase, then Competition Peak. A B meet runs the last two. A C meet has no blocks. Tap a block to open the program. A date too close for a full block says to keep your current training and taper.
- **Taper:** for the last 14 days, workouts the app generates ease off: about 80% of usual volume until a week out, about 60% in the last week with no heavier loads than you have recently planned, and the lightest volume for the final two days. On meet day they <!-- until next -->give recovery work only<!-- /until --><!-- since next -->stay very light<!-- /since -->. Programs have their own taper built in.
- **Rehearse meet day:** two habits with a start date that depends on priority, training with collars on (28, 21 or 14 days out for A, B or C) and warming up with the jumps the warm-up room will use (21, 14 or 7 days).
- **Making your class:** <!-- until next -->with a target class, your latest bodyweight is set against the limit and a sentence says whether your pace is on track. A chart appears once bodyweight is logged on two days. Add your bodyweight in your profile first. The open class has no limit, so there is nothing to make.<!-- /until --><!-- since next -->with a target class, a section shows where you stand. See [Weight class guidance](#weight-class-guidance).<!-- /since -->

<!-- since next -->

Building to your first meet? [First Meet](/help/train/first-meet/) (Pro) is a program that ends on your meet day. While it is running toward your planned meet, **Training blocks** shows which week you are on instead of the list of programs.

<!-- /since -->

The planner does not set your openers. That happens when you start Meet Day.

<!-- since next -->

## Move a meet and see the plan first

When you pick a different date for your next meet, nothing is saved yet. **If you move this meet** appears under **Your next meet** and puts the two plans side by side: the meet date, days to go, when the first block starts and when the taper starts. Under them are the blocks for the new date, marked **New** where one is added, with a line for any block that no longer fits.

- Tap **Move the meet** to save the new date.
- Tap **Keep** (it shows the old date), or pick the old date again, to leave things as they are.
- If you leave the screen without tapping **Move the meet**, the old date stays.

Logged workouts and the program you are running do not change. Planning your first meet, or your next one after a meet has passed, saves straight away.

## Weight class guidance

This section needs a target class. It is for lifters 18 and over, going by the date of birth in your profile. If you have not added one, the section shows your latest bodyweight and class, and **Open Profile** takes you there to add it. Under 18, it shows bodyweight and class only: lift in the class you are in today, and talk to a coach, a parent and a doctor before changing your weight for a meet.

For adults, it compares your latest bodyweight with the class limit (add your bodyweight in Profile first):

- Over about 1% of bodyweight a week to make the class gets a caution, and over 1.5% a warning.
- In the last 7 days it gives no weekly pace. Do not try to lose it in a hurry: lift in the class above.
- If your log shows you have been losing 1% a week or more, it says so. Over 1.5%, eat and drink normally and talk to a doctor or a sports dietitian.
- From 8 weeks to just over a week out, if your recent weigh-ins cover at least three weeks, it can show where they would put you on meet day.
- Once the meet has passed, it shows your bodyweight and no limit, pace or warnings.

Where the pace or the projection is a problem, the suggestion is the class above or a later meet. The open class has no limit. The chart appears once bodyweight is logged on two days.

Tap **How we set these limits** to see the sources in About the Data:

- [National Athletic Trainers' Association position statement (2011)](https://pmc.ncbi.nlm.nih.gov/articles/PMC3419563/): weekly loss should not pass 1.5% of bodyweight.
- [American College of Sports Medicine consensus statement](https://researchonline.ljmu.ac.uk/id/eprint/17789/1/ACSM%20Consensus%20Statement%20Weight%20Making.pdf): extreme methods often harm health and performance, and qualified nutrition help is advised.
- [American Academy of Pediatrics clinical report (2017)](https://doi.org/10.1542/peds.2017-1871): athletes who are still growing should not be pushed to lose weight for performance.
- [Garthe and others (2011)](https://pubmed.ncbi.nlm.nih.gov/21558571/): in 24 athletes who strength trained, those who lost about 0.7% a week gained more muscle and upper body strength than a faster group.

The 1% caution is the app's own line, set between the study's 0.7% and the 1.5% ceiling. This is planning guidance, not medical advice.

<!-- /since -->

## More than one meet

**Add a later meet** under **Later meets** plans up to three in all. Peak for the A meets and train through the rest. A **Season** timeline appears once you have more than one. Swipe a later meet to remove it. **Clear meet** removes the next one and moves the next later meet up. It asks first.

Planning guidance is not medical advice. Talk weight changes through with a coach or a physician.

:::note[Android]
Android has the same screen, sections and Pro lock.
:::
