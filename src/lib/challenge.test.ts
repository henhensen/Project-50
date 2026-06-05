import { describe, it, expect } from 'vitest'
import { getStartDate, getCurrentDayNumber } from './challenge'
import { makeDay } from '../test/factories'

const day = (day_number: number, date: string) => makeDay({ day_number, date })

describe('challenge calendar helpers', () => {
  it('uses today as the start date when there are no check-ins', () => {
    expect(getStartDate([], '2026-06-05')).toBe('2026-06-05')
    expect(getCurrentDayNumber([], '2026-06-05')).toBe(1)
  })

  it('uses the earliest check-in date as the start', () => {
    const days = [day(3, '2026-06-07'), day(1, '2026-06-05'), day(2, '2026-06-06')]
    expect(getStartDate(days, '2026-06-09')).toBe('2026-06-05')
  })

  it('maps today to the correct challenge day number', () => {
    const days = [day(1, '2026-06-01')]
    expect(getCurrentDayNumber(days, '2026-06-05')).toBe(5)
  })

  it('clamps the day number to the 1–50 range', () => {
    const days = [day(1, '2026-01-01')] // far in the past
    expect(getCurrentDayNumber(days, '2026-06-05')).toBe(50)
  })
})
