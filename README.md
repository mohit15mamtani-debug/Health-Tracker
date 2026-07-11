# Health Tracker

A personal, gamified health tracker web app — meals, intermittent fasting,
supplements, workouts, and weight/waist progress in one dark-mode dashboard.
Built around an insulin-first coaching plan (14:10 daily fasting + weekly
24hr fast), with a vegetarian meal rotation, badminton + gym training split,
and XP/achievements to keep it fun to stick with.

**Live app:** deployed automatically via GitHub Pages on every push to
`main` — see repo Settings → Pages for the URL once enabled.

## Features

- **Today** — live fasting clock (daily 14:10 window + Sunday 24hr fast),
  today's 2-meal plan, supplement checklist, workout log, water tracker,
  XP bar and streak counter.
- **Meals** — full Mon–Sun rotating meal plan with kcal and prep notes.
- **Supplements** — daily/rotating supplement stack with timing rationale.
- **Train** — daily schedule timeline (wake → fasted training → meals →
  sleep) plus the weekly gym/badminton split.
- **Progress** — weight & waist logging, trend chart toward goal weight,
  full history.
- **Awards** — achievements and a 10-level XP ladder.

All data is stored locally in the browser (`localStorage` via Zustand
persist) — nothing leaves the device, no backend required. Dark mode is
locked on regardless of system theme.

## Running locally

```bash
npm install
npm run dev
```

## Building for production

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

The `dist/` folder is a fully static site — deployable to GitHub Pages,
Netlify, Vercel, or any static host.

## Installing on iPhone as an app

1. Open the deployed URL in **Safari** on your iPhone.
2. Tap **Share → Add to Home Screen**.
3. It opens fullscreen, dark mode, with its own icon — no browser UI.

## Calendar reminders (`calendar/`)

`calendar/obesity-code-schedule.ics` contains every recurring reminder
(meals, supplements, workouts, weekly fast) as a one-time-importable
calendar file. Each event fires a **silent** notification 10 minutes
before it starts and shows up on the native iOS Calendar widget once
imported. See `calendar/README.md` for exact import steps and how to
regenerate it after a plan change (`node scripts/generate-ics.mjs`).

## Editing the plan

All plan content lives in `src/data/`:

- `mealPlan.ts` — the rotating meal plan.
- `supplements.ts` — supplement stack, dose, and timing.
- `schedule.ts` — daily timeline and weekly gym/badminton days.
- `gamification.ts` — XP values, level titles, and achievement definitions.

Update these files as the plan evolves — no other code changes needed for
content updates. After changing `schedule.ts`, also update
`scripts/generate-ics.mjs` and regenerate the calendar file.
