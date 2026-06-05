// ── Achievement badge definitions + earn logic (pure) ───────

import type { ChallengeDay } from './types'
import { HABIT_KEYS } from './types'

export const BADGE_DEFS = [
  { key: 'first_step',    label: 'First Step',    icon: '👟', desc: 'Your very first check-in'  },
  { key: 'perfect_day',   label: 'Perfect Day',   icon: '⚡', desc: 'All 7 habits in one day'  },
  { key: 'on_fire',       label: 'On Fire',       icon: '🔥', desc: '3 consecutive perfect days'},
  { key: 'one_week',      label: 'One Week',      icon: '🗓️', desc: '7-day streak'              },
  { key: 'two_weeks',     label: 'Two Weeks',     icon: '💪', desc: '14-day streak'             },
  { key: 'three_weeks',   label: 'Three Weeks',   icon: '🏋️', desc: '21-day streak'             },
  { key: 'one_month',     label: 'One Month',     icon: '🥇', desc: '30-day streak'             },
  { key: 'legend',        label: 'Legend',        icon: '👑', desc: 'Completed all 50 days'     },
] as const

export type BadgeKey = (typeof BADGE_DEFS)[number]['key']

export function isAllDone(day: ChallengeDay): boolean {
  return HABIT_KEYS.every((k) => day.habits[k] === true)
}

/** Compute which badges should be unlocked given the current days + streak. */
export function computeEarnedBadges(days: ChallengeDay[], currentStreak: number): BadgeKey[] {
  const earned: BadgeKey[] = []
  const doneDays = days.filter(isAllDone)

  if (days.length >= 1)      earned.push('first_step')   // any check-in (even partial)
  if (doneDays.length >= 1)  earned.push('perfect_day')  // first all-7 day
  if (currentStreak >= 7)    earned.push('one_week')
  if (currentStreak >= 14)   earned.push('two_weeks')
  if (currentStreak >= 21)   earned.push('three_weeks')
  if (currentStreak >= 30)   earned.push('one_month')
  if (days.find((d) => d.day_number === 50 && isAllDone(d))) earned.push('legend')

  // on_fire: 3 consecutive perfect days (by day number)
  const doneDayNums = new Set(doneDays.map((d) => d.day_number))
  for (let i = 1; i <= 48; i++) {
    if (doneDayNums.has(i) && doneDayNums.has(i + 1) && doneDayNums.has(i + 2)) {
      earned.push('on_fire')
      break
    }
  }

  return [...new Set(earned)]
}
