# Project 50

A habit tracker for the "Project 50" challenge: seven daily habits for 50 consecutive days. Sign in, tick off the day, and see streaks, badges, milestones and a weekly summary.

Live: https://project-50-two.vercel.app

## The challenge

Every day for 50 calendar days:

1. Wake up before 8:00 AM
2. Morning routine
3. Exercise
4. Reading
5. Skill learning
6. Healthy diet
7. Journal

Day 1 is the first check-in. A missed day still counts as a calendar day, so gaps stay visible instead of quietly shifting the finish line. Days are computed in Malaysia time (UTC+8).

## Features

- **Today:** toggle the seven habits, rate your energy, write a journal line; a celebration when all seven are done.
- **Dashboard:** a 50-day grid and a stats bar (current day, current streak, longest streak, days completed).
- **Badges:** First Step, Perfect Day, On Fire, One Week through One Month, and Legend for all 50 days.
- **Milestones and journal:** a timeline of milestones and every journal entry in one list.
- **Weekly summary:** a pop-up recap of the past week.

## Stack

React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, Supabase (email and password auth, Postgres), deployed on Vercel.

Each user can read and write only their own rows: row level security is on for every table (`supabase/migrations/001_initial_schema.sql`). The challenge rules (calendar, streaks, badges, weekly stats) are pure functions in `src/lib/` with unit tests.

## Run locally

```bash
npm install
cp .env.local.example .env.local   # add your Supabase project URL and anon key
npm run dev
```

Apply `supabase/migrations/001_initial_schema.sql` to your Supabase project first.

```bash
npm test        # 29 unit tests (Vitest)
npm run build
```
