import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import {
  getMYTDateString,
  getMYTHour,
  isCheckInOpen,
  isSundayMYT,
  secondsUntilCheckInOpen,
  daysBetween,
  addDaysToDateString,
  getMYTYesterdayString,
  formatCountdown,
} from './time'

// Helper: pin the wall clock to a precise UTC instant.
function at(iso: string) {
  vi.setSystemTime(new Date(iso))
}

describe('time (MYT, UTC+8) — timezone-proof', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('converts a UTC instant to the correct MYT date + hour', () => {
    at('2026-06-05T06:00:00Z') // 06:00 UTC -> 14:00 MYT, same day
    expect(getMYTHour()).toBe(14)
    expect(getMYTDateString()).toBe('2026-06-05')
  })

  it('rolls the MYT date forward late in the UTC day', () => {
    at('2026-06-05T20:00:00Z') // 20:00 UTC -> 04:00 MYT next day
    expect(getMYTHour()).toBe(4)
    expect(getMYTDateString()).toBe('2026-06-06')
  })

  it('opens check-in at/after 5am MYT, locks before', () => {
    at('2026-06-05T20:00:00Z') // 04:00 MYT -> locked
    expect(isCheckInOpen()).toBe(false)
    at('2026-06-04T21:00:00Z') // 05:00 MYT -> open
    expect(getMYTHour()).toBe(5)
    expect(isCheckInOpen()).toBe(true)
  })

  it('counts seconds remaining until 5am when locked', () => {
    at('2026-06-05T20:00:00Z') // 04:00 MYT -> 1h to 5am
    expect(secondsUntilCheckInOpen()).toBe(3600)
    at('2026-06-05T06:00:00Z') // already past 5am
    expect(secondsUntilCheckInOpen()).toBe(0)
  })

  it('detects Sunday in MYT', () => {
    at('2026-06-07T06:00:00Z') // 14:00 MYT Sunday June 7
    expect(isSundayMYT()).toBe(true)
    at('2026-06-05T06:00:00Z') // Friday
    expect(isSundayMYT()).toBe(false)
  })

  it('does date-string arithmetic', () => {
    expect(daysBetween('2026-06-05', '2026-06-08')).toBe(3)
    expect(daysBetween('2026-06-08', '2026-06-05')).toBe(-3)
    expect(addDaysToDateString('2026-06-05', -1)).toBe('2026-06-04')
    expect(addDaysToDateString('2026-06-30', 1)).toBe('2026-07-01')
  })

  it('computes yesterday in MYT', () => {
    at('2026-06-05T06:00:00Z')
    expect(getMYTYesterdayString()).toBe('2026-06-04')
  })

  it('formats countdowns', () => {
    expect(formatCountdown(3661)).toBe('1h 1m 1s')
    expect(formatCountdown(61)).toBe('1m 1s')
    expect(formatCountdown(5)).toBe('5s')
  })
})
