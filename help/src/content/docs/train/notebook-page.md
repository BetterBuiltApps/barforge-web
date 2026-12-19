---
title: Notebook page
description: See a logged session written the way lifters write it, one line per lift, and share it as a picture.
covers:
  - shared/ios/App/Features/Train/Sharing/NotebookPageView.swift
  - shared/ios/App/Features/Train/History/SessionDetailView.swift
  - shared/ios/Core/Sources/BarforgeCore/Domain/Sharing/NotebookPage.swift
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/train/logbook/NotebookPageContent.kt
  - shared/android/app/src/main/java/com/betterbuiltapps/liftinglab/features/sharing/NotebookPageCard.kt
  - shared/android/domain-core/src/main/kotlin/com/betterbuiltapps/liftinglab/domain/sharing/NotebookPage.kt
verified_for: "1.9"
since: "next"
---

A notebook page is a whole session at a glance: the date, the unit, and one line for each lift with a short entry for each set. It is free, on iPhone and Android.

## Open it

1. Open **Train** and tap **Log Book**.
2. Tap a session.
3. Switch from **Details** to **Page** at the top. A session opens on Details each time.

## Read it

| Entry | Meaning |
|---|---|
| `100×3` | 100 for 3 reps |
| `100×3×4` | 100 for 3 reps, four sets in a row |
| `112✗` | a missed single at 112 |
| `100×1+2` | a complex at 100, 1 rep of the first lift and 2 of the second |
| A circle round an entry | a personal record |

- The unit, kg or lb, is shown once at the top of the page.
- Skipped sets and sets you never logged are left off.
- Warm-up sets are written too, and are never counted together with working sets.
- Dumbbell lines say so, and the weight is per hand.
- Sets timed or measured by distance show the time or the distance.

## Share it

Tap **Share page** to send the page as a picture, with the Barforge Weightlifting wordmark under it. If the session has notes, an **Include notes** switch appears above the button. It is off each time you open the page, so your notes go on the picture only when you choose.

For a full record as text or PDF, see [Log Book](/help/train/prs-and-log-book/).
