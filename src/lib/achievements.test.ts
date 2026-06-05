import { describe, it, expect } from 'vitest'
import { computeEarnedBadges } from './achievements'
import { makeDay, fullHabits, partialHabits } from '../test/factories'

const complete = (day_number: number) =>
  makeDay({ day_number, date: `2026-06-${String(day_number).padStart(2, '0')}`, habits: fullHabits() })
const partial = (day_number: number) =>
  makeDay({ day_number, date: `2026-06-${String(day_number).padStart(2, '0')}`, habits: partialHabits(3) })

describe('computeEarnedBadges', () => {
  it('earns nothing with no days', () => {
    expect(computeEarnedBadges([], 0)).toEqual([])
  })

  it('earns First Step (only) for a partial first check-in', () => {
    expect(computeEarnedBadges([partial(1)], 0)).toEqual(['first_step'])
  })

  it('earns First Step + Perfect Day on the first all-7 day', () => {
    const earned = computeEarnedBadges([complete(1)], 1)
    expect(earned).toContain('first_step')
    expect(earned).toContain('perfect_day')
    expect(earned).not.toContain('one_week')
  })

  it('earns On Fire after 3 consecutive perfect days', () => {
    const earned = computeEarnedBadges([complete(1), complete(2), complete(3)], 3)
    expect(earned).toContain('on_fire')
  })

  it('earns streak badges at the right thresholds', () => {
    const days = [complete(1)]
    expect(computeEarnedBadges(days, 7)).toContain('one_week')
    expect(computeEarnedBadges(days, 14)).toContain('two_weeks')
    expect(computeEarnedBadges(days, 21)).toContain('three_weeks')
    expect(computeEarnedBadges(days, 30)).toContain('one_month')
    expect(computeEarnedBadges(days, 6)).not.toContain('one_week')
  })

  it('earns Legend when day 50 is complete', () => {
    const days = [makeDay({ day_number: 50, date: '2026-07-20', habits: fullHabits() })]
    expect(computeEarnedBadges(days, 1)).toContain('legend')
  })
})
