import { useMemo } from 'react'
import type { ChallengeDay } from '../lib/types'
import { computeStreak } from '../lib/streak'
import type { StreakResult } from '../lib/streak'

export function useStreak(days: ChallengeDay[]): StreakResult {
  return useMemo(() => computeStreak(days), [days])
}
