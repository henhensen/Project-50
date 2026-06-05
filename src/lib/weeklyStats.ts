import type { ChallengeDay } from './types'
import { HABIT_KEYS, HABIT_LABELS } from './types'

export interface WeekSummary {
  weekNumber: number       // 1-based (week 1 = days 1-7)
  startDay: number
  endDay: number
  totalHabitsDone: number
  totalHabitsPossible: number
  completionPct: number
  perfectDays: number      // days with all 7 habits
  bestDay: number | null   // day_number with most habits done
  worstHabit: string | null  // habit key missed most this week
  avgEnergy: number | null   // average energy rating (1-5)
  energyByDay: (number | null)[]  // energy per day of the week
}

export function computeWeekSummary(
  days: ChallengeDay[],
  weekNumber: number
): WeekSummary | null {
  const startDay = (weekNumber - 1) * 7 + 1
  const endDay = Math.min(startDay + 6, 50)

  const weekDays = days.filter(
    (d) => d.day_number >= startDay && d.day_number <= endDay
  )

  if (weekDays.length === 0) return null

  // Total habits done this week
  let totalHabitsDone = 0
  let perfectDays = 0
  let bestDayCount = 0
  let bestDay: number | null = null

  // Miss counts per habit
  const missCounts: Record<string, number> = {}
  HABIT_KEYS.forEach((k) => { missCounts[k] = 0 })

  for (const d of weekDays) {
    let dayCount = 0
    for (const k of HABIT_KEYS) {
      if (d.habits[k]) {
        totalHabitsDone++
        dayCount++
      } else {
        missCounts[k]++
      }
    }
    if (dayCount === HABIT_KEYS.length) perfectDays++
    if (dayCount > bestDayCount) {
      bestDayCount = dayCount
      bestDay = d.day_number
    }
  }

  const totalHabitsPossible = weekDays.length * HABIT_KEYS.length
  const completionPct = Math.round((totalHabitsDone / totalHabitsPossible) * 100)

  // Worst habit = most misses
  const worstHabitKey = Object.entries(missCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null
  const worstHabit = worstHabitKey ? HABIT_LABELS[worstHabitKey as keyof typeof HABIT_LABELS] : null

  // Energy stats
  const energyDays = weekDays.filter((d) => d.energy_rating != null)
  const avgEnergy =
    energyDays.length > 0
      ? Math.round((energyDays.reduce((sum, d) => sum + (d.energy_rating ?? 0), 0) / energyDays.length) * 10) / 10
      : null

  // Energy by day slot (index 0 = startDay)
  const energyByDay: (number | null)[] = Array.from({ length: endDay - startDay + 1 }, (_, i) => {
    const d = weekDays.find((wd) => wd.day_number === startDay + i)
    return d?.energy_rating ?? null
  })

  return {
    weekNumber,
    startDay,
    endDay,
    totalHabitsDone,
    totalHabitsPossible,
    completionPct,
    perfectDays,
    bestDay,
    worstHabit,
    avgEnergy,
    energyByDay,
  }
}

/** Returns all week summaries that have at least 1 day of data */
export function computeAllWeekSummaries(days: ChallengeDay[]): WeekSummary[] {
  const results: WeekSummary[] = []
  for (let w = 1; w <= 8; w++) { // 50 days = up to 8 weeks (last partial)
    const summary = computeWeekSummary(days, w)
    if (summary) results.push(summary)
  }
  return results
}
