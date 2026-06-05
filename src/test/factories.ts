import type { ChallengeDay, HabitsMap } from '../lib/types'
import { HABIT_KEYS } from '../lib/types'

/** All 7 habits set to true. */
export const fullHabits = (): HabitsMap =>
  Object.fromEntries(HABIT_KEYS.map((k) => [k, true])) as HabitsMap

/** First `n` habits true (for partial days). */
export const partialHabits = (n: number): HabitsMap =>
  Object.fromEntries(HABIT_KEYS.slice(0, n).map((k) => [k, true])) as HabitsMap

/** Build a ChallengeDay with sensible defaults. */
export function makeDay(
  over: Partial<ChallengeDay> & { day_number: number; date: string }
): ChallengeDay {
  return {
    id: `id-${over.day_number}`,
    user_id: 'u1',
    habits: {},
    journal_note: null,
    energy_rating: null,
    created_at: '',
    updated_at: '',
    ...over,
  }
}
