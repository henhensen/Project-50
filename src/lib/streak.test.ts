import { describe, it, expect } from 'vitest'
import { computeStreak, isDayComplete } from './streak'
import { makeDay, fullHabits, partialHabits } from '../test/factories'

const complete = (day_number: number, date: string) =>
  makeDay({ day_number, date, habits: fullHabits() })
const partial = (day_number: number, date: string, n = 4) =>
  makeDay({ day_number, date, habits: partialHabits(n) })

describe('isDayComplete', () => {
  it('is true only when all 7 habits are done', () => {
    expect(isDayComplete(complete(1, '2026-06-01'))).toBe(true)
    expect(isDayComplete(partial(1, '2026-06-01', 6))).toBe(false)
  })
})

describe('computeStreak (strict, calendar-date based)', () => {
  const TODAY = '2026-06-05'
  const YDAY = '2026-06-04'

  it('returns zeros for no days', () => {
    expect(computeStreak([], TODAY, YDAY)).toEqual({
      currentStreak: 0,
      longestStreak: 0,
      totalCompleted: 0,
    })
  })

  it('counts a run of consecutive complete days ending today', () => {
    const days = [
      complete(1, '2026-06-03'),
      complete(2, '2026-06-04'),
      complete(3, '2026-06-05'),
    ]
    expect(computeStreak(days, TODAY, YDAY)).toEqual({
      currentStreak: 3,
      longestStreak: 3,
      totalCompleted: 3,
    })
  })

  it('keeps the current streak alive if the last complete day was yesterday', () => {
    const days = [complete(1, '2026-06-03'), complete(2, '2026-06-04')]
    const r = computeStreak(days, TODAY, YDAY)
    expect(r.currentStreak).toBe(2)
  })

  it('resets the current streak to 0 after a missed calendar day', () => {
    // last complete was 06-03; today is 06-06, so 06-04 and 06-05 were missed
    const days = [
      complete(1, '2026-06-01'),
      complete(2, '2026-06-02'),
      complete(3, '2026-06-03'),
    ]
    const r = computeStreak(days, '2026-06-06', '2026-06-05')
    expect(r.currentStreak).toBe(0)
    expect(r.longestStreak).toBe(3)
    expect(r.totalCompleted).toBe(3)
  })

  it('breaks longest run on a gap but keeps the higher of two runs', () => {
    const days = [
      complete(1, '2026-06-01'),
      complete(2, '2026-06-02'), // run of 2
      // gap on 06-03
      complete(4, '2026-06-04'),
      complete(5, '2026-06-05'), // run of 2, ends today
    ]
    const r = computeStreak(days, TODAY, YDAY)
    expect(r.longestStreak).toBe(2)
    expect(r.currentStreak).toBe(2)
    expect(r.totalCompleted).toBe(4)
  })

  it('ignores partial days entirely', () => {
    const days = [
      complete(1, '2026-06-04'),
      partial(2, '2026-06-05', 6), // 6/7 today — does NOT count
    ]
    const r = computeStreak(days, TODAY, YDAY)
    // latest complete is yesterday -> streak alive at 1, partial uncounted
    expect(r.currentStreak).toBe(1)
    expect(r.totalCompleted).toBe(1)
  })
})
