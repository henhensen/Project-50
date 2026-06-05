import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { ChallengeDay } from '../lib/types'
import { computeEarnedBadges } from '../lib/achievements'
import type { BadgeKey } from '../lib/achievements'
import { useAuth } from '../context/AuthContext'

export { BADGE_DEFS, computeEarnedBadges } from '../lib/achievements'
export type { BadgeKey } from '../lib/achievements'

export interface Achievement {
  badge_key: BadgeKey
  unlocked_at: string
}

export function useAchievements(days: ChallengeDay[], currentStreak: number) {
  const { user } = useAuth()
  const [unlocked, setUnlocked] = useState<Achievement[]>([])
  const [newlyUnlocked, setNewlyUnlocked] = useState<BadgeKey[]>([])

  const fetchAchievements = useCallback(async () => {
    if (!user) return
    const { data } = await supabase
      .from('achievements')
      .select('badge_key, unlocked_at')
      .eq('user_id', user.id)
    if (data) setUnlocked(data as Achievement[])
  }, [user])

  useEffect(() => { fetchAchievements() }, [fetchAchievements])

  // Accepts fresh data so the caller can check against the just-saved
  // state (React state updates are async — relying on `days`/`currentStreak`
  // from the closure would lag badge unlocks by one save).
  const checkAndUnlock = useCallback(async (
    daysOverride?: ChallengeDay[],
    streakOverride?: number
  ) => {
    const effectiveDays = daysOverride ?? days
    const effectiveStreak = streakOverride ?? currentStreak
    if (!user || effectiveDays.length === 0) return

    const earned = computeEarnedBadges(effectiveDays, effectiveStreak)
    const alreadyHave = new Set(unlocked.map((a) => a.badge_key))
    const toUnlock = earned.filter((k) => !alreadyHave.has(k))

    if (toUnlock.length === 0) return

    const rows = toUnlock.map((badge_key) => ({ user_id: user.id, badge_key }))
    const { data } = await supabase
      .from('achievements')
      .upsert(rows, { onConflict: 'user_id,badge_key' })
      .select('badge_key, unlocked_at')

    if (data && data.length > 0) {
      setUnlocked((prev) => [...prev, ...(data as Achievement[])])
      setNewlyUnlocked(toUnlock)
    }
  }, [user, days, currentStreak, unlocked])

  const clearNewlyUnlocked = useCallback(() => setNewlyUnlocked([]), [])

  const unlockedKeys = new Set(unlocked.map((a) => a.badge_key))

  return { unlocked, unlockedKeys, newlyUnlocked, checkAndUnlock, clearNewlyUnlocked }
}
