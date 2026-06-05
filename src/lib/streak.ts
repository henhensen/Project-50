// ── Streak computation (calendar-date based, strict) ─────────
// A day "counts" only when all 7 habits are done. The streak is the
// run of CONSECUTIVE CALENDAR DATES that are complete. Miss a calendar
// day and the current streak resets to 0 (completed days still count).

import type { ChallengeDay } from './types'
import { HABIT_KEYS } from './types'
import { daysBetween, getMYTDateString, getMYTYesterdayString } from './time'

export interface StreakResult {
  currentStreak: number
  longestStreak: number
  totalCompleted: number
}

/** A day is complete only when every one of the 7 habits is true. */
export function isDayComplete(day: ChallengeDay): boolean {
  return HABIT_KEYS.every((k) => day.habits[k] === true)
}

/**
 * Compute streaks from the calendar dates of completed days.
 * `today` / `yesterday` are injectable for testing; default to MYT now.
 */
export function computeStreak(
  days: ChallengeDay[],
  today: string = getMYTDateString(),
  yesterday: string = getMYTYesterdayString()
): StreakResult {
  // Unique, sorted calendar dates of complete days.
  const dates = [
    ...new Set(days.filter(isDayComplete).map((d) => d.date).filter(Boolean)),
  ].sort()

  const totalCompleted = dates.length
  if (totalCompleted === 0) {
    return { currentStreak: 0, longestStreak: 0, totalCompleted: 0 }
  }

  // Longest run of consecutive calendar dates.
  let longest = 1
  let run = 1
  for (let i = 1; i < dates.length; i++) {
    run = daysBetween(dates[i - 1], dates[i]) === 1 ? run + 1 : 1
    if (run > longest) longest = run
  }

  // Current streak: the run ending at the most recent complete date —
  // but only "alive" if that date is today or yesterday. Otherwise the
  // streak has already been broken by a missed day.
  const latest = dates[dates.length - 1]
  let current = 0
  if (latest === today || latest === yesterday) {
    current = 1
    for (let i = dates.length - 1; i > 0; i--) {
      if (daysBetween(dates[i - 1], dates[i]) === 1) current++
      else break
    }
  }

  return { currentStreak: current, longestStreak: longest, totalCompleted }
}
