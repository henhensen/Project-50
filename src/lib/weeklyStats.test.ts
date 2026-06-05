import { describe, it, expect } from 'vitest'
import { computeWeekSummary, computeAllWeekSummaries } from './weeklyStats'
import { makeDay, fullHabits, partialHabits } from '../test/factories'

describe('computeWeekSummary', () => {
  it('returns null for a week with no data', () => {
    expect(computeWeekSummary([], 1)).toBeNull()
  })

  it('aggregates completion, perfect days, best day, and energy', () => {
    const days = [
      makeDay({ day_number: 1, date: '2026-06-01', habits: fullHabits(), energy_rating: 4 }),
      makeDay({ day_number: 2, date: '2026-06-02', habits: partialHabits(5), energy_rating: 2 }),
      makeDay({ day_number: 3, date: '2026-06-03', habits: fullHabits(), energy_rating: null }),
    ]
    const s = computeWeekSummary(days, 1)!
    expect(s.weekNumber).toBe(1)
    expect(s.startDay).toBe(1)
    expect(s.endDay).toBe(7)
    expect(s.totalHabitsDone).toBe(7 + 5 + 7) // 19
    expect(s.totalHabitsPossible).toBe(3 * 7) // 21
    expect(s.completionPct).toBe(90) // round(19/21*100)
    expect(s.perfectDays).toBe(2)
    expect(s.bestDay).toBe(1)
    expect(s.avgEnergy).toBe(3) // (4+2)/2, day 3 has no rating
    expect(s.energyByDay).toHaveLength(7)
    expect(s.energyByDay[0]).toBe(4)
    expect(s.energyByDay[2]).toBeNull()
  })

  it('identifies the most-missed habit', () => {
    const days = [
      // wake_up is the only habit missed both days -> worst
      makeDay({ day_number: 1, date: '2026-06-01', habits: { ...fullHabits(), wake_up: false } }),
      makeDay({ day_number: 2, date: '2026-06-02', habits: { ...fullHabits(), wake_up: false } }),
    ]
    const s = computeWeekSummary(days, 1)!
    expect(s.worstHabit).toMatch(/Wake up/i)
  })
})

describe('computeAllWeekSummaries', () => {
  it('returns one summary per week that has data', () => {
    const days = [
      makeDay({ day_number: 1, date: '2026-06-01', habits: fullHabits() }),
      makeDay({ day_number: 8, date: '2026-06-08', habits: fullHabits() }), // week 2
    ]
    const all = computeAllWeekSummaries(days)
    expect(all.map((w) => w.weekNumber)).toEqual([1, 2])
  })
})
