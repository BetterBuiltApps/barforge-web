---
title: Score your total with Sinclair and Robi points
description: Turn a snatch and clean and jerk total into a Sinclair score or Robi points, and see how each is worked out and what is free.
covers:
  - weightlifting/ios/App/Features/Tools/SinclairView.swift
  - weightlifting/ios/App/Features/Tools/RobiView.swift
  - shared/ios/App/Features/Tools/ToolsHubView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/SinclairCalculator.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/RobiCalculator.swift
  - weightlifting/data/sinclair.json
  - weightlifting/data/robi.json
  - weightlifting/data/iwf_weight_classes.json
  - weightlifting/data/world_records.json
  - weightlifting/android/flavor/main/java/com/betterbuiltapps/liftinglab/features/tools/SinclairScreen.kt
  - weightlifting/android/flavor/main/java/com/betterbuiltapps/liftinglab/features/tools/RobiScreen.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/tools/ToolsHubScreen.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/SinclairCalculator.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/RobiCalculator.kt
verified_for: "1.8"
since: "1.8"
---

Sinclair and Robi points let you compare totals across bodyweights. Both are free calculators <!-- until next -->under **Compete** in the **Tools** tab<!-- /until --><!-- since next -->under **Calculate** in the **Tools** tab<!-- /since -->, one tile each: **Sinclair** and **Robi Points**.

## Sinclair

Sinclair multiplies your total by a coefficient for your bodyweight, so a lighter and a heavier lifter can be compared.

1. Open **Tools**, then **Sinclair**.
2. Check **Sex**, **Bodyweight**, **Snatch** and **Clean & Jerk**. They start from your profile and your current records, and you can type over any of them. Typing does not change your profile.
3. Read the score. The line under it shows the coefficient and the total it came from.

The coefficient is 10 to the power of A times the square of log10 of bodyweight over b, for bodyweights under b, and 1.0 at or above b. The score is the coefficient times your total. The app uses the 2021 to 2024 IWF constants, the latest set confirmed: men A 0.722762521, b 193.609, women A 0.787004341, b 153.757. The card names the cycle.

## Robi

Robi points score your total against the world record total of your bodyweight class, so the record scores 1000.

1. Open **Tools**, then **Robi Points**.
2. Check **Sex**, **Weight class** and **Competition total**. The class starts from your profile, the total from your snatch and clean and jerk records.
3. Read the points and the percentage of the class record total below them.

Points are 1000 times your total over the record total, raised to the power log2(10), about 3.32. That exponent means half the record scores 100 points. It matches the IWF's own Robi calculator.

The classes are the IWF classes in force from 1 August 2026. Men: 60, 65, 70, 75, 85, 95, 110 and +110 kg. Women: 49, 53, 57, 61, 69, 77, 86 and +86 kg. If your profile still holds a retired class, such as 71 or 58 kg, Robi scores against a current class and says so. Pick one on the screen, or update your profile.

To score a total without the app, use the free [Sinclair calculator](/calculators/sinclair/) or [Robi points calculator](/calculators/robi-points/) on the web.

## Gotchas

- Both screens need a total. Without records, enter a snatch and a clean and jerk by hand.
- Sinclair also needs a bodyweight.
- The world records are a snapshot, dated in the footnote on the Robi screen. Check the date before comparing.
- Sinclair is also the score shown in [Meet Day](/help/compete/meet-day/).

:::note[Android]
Android has the same two tiles and screens, with the same constants and classes.
:::
