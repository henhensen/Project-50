// ── Challenge calendar helpers (pure) ───────────────────────
// The challenge runs over 50 consecutive calendar days starting from
// the user's first check-in. "Day N" is the Nth calendar day — whether
// or not it was completed — so missed days leave visible gaps.

import type { ChallengeDay } from './types'
import { daysBetween, getMYTDateString } from './time'

export const TOTAL_DAYS = 50

/** Start date = earliest check-in date, or today if no check-ins yet. */
export function getStartDate(
  days: ChallengeDay[],
  today: string = getMYTDateString()
): string {
  const dates = days.map((d) => d.date).filter(Boolean).sort()
  return dates[0] ?? today
}

/** Which challenge day (1–50) today's calendar date maps to. */
export function getCurrentDayNumber(
  days: ChallengeDay[],
  today: string = getMYTDateString()
): number {
  const start = getStartDate(days, today)
  const n = daysBetween(start, today) + 1
  return Math.min(Math.max(n, 1), TOTAL_DAYS)
}
