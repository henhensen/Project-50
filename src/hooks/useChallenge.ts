import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { ChallengeDay, HabitsMap } from '../lib/types'
import { getMYTDateString } from '../lib/time'
import { getCurrentDayNumber, getStartDate } from '../lib/challenge'
import { useAuth } from '../context/AuthContext'

interface UpsertResult {
  error: string | null
  day?: ChallengeDay
}

export function useChallenge() {
  const { user } = useAuth()
  const [days, setDays] = useState<ChallengeDay[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchDays = useCallback(async () => {
    if (!user) return
    setLoading(true)
    const { data, error } = await supabase
      .from('challenge_days')
      .select('*')
      .eq('user_id', user.id)
      .order('day_number', { ascending: true })

    if (error) {
      setError(error.message)
    } else {
      setError(null)
      setDays(data ?? [])
    }
    setLoading(false)
  }, [user])

  useEffect(() => {
    fetchDays()
  }, [fetchDays])

  const todayMYT = getMYTDateString()
  const startDate = getStartDate(days, todayMYT)
  const currentDayNumber = getCurrentDayNumber(days, todayMYT)
  const todayRow = days.find((d) => d.date === todayMYT)

  const upsertDay = useCallback(
    async (
      dayNumber: number,
      habits: HabitsMap,
      journalNote: string,
      energyRating: number | null = null
    ): Promise<UpsertResult> => {
      if (!user) return { error: 'Not authenticated' }

      const { data, error } = await supabase
        .from('challenge_days')
        .upsert(
          {
            user_id: user.id,
            day_number: dayNumber,
            date: getMYTDateString(),
            habits,
            journal_note: journalNote || null,
            energy_rating: energyRating,
          },
          { onConflict: 'user_id,day_number' }
        )
        .select()
        .single()

      if (error) {
        return { error: error.message }
      }

      // Optimistic update
      setDays((prev) => {
        const idx = prev.findIndex((d) => d.day_number === dayNumber)
        if (idx >= 0) {
          const updated = [...prev]
          updated[idx] = data
          return updated
        }
        return [...prev, data].sort((a, b) => a.day_number - b.day_number)
      })

      return { error: null, day: data as ChallengeDay }
    },
    [user]
  )

  return {
    days,
    loading,
    error,
    upsertDay,
    refetch: fetchDays,
    currentDayNumber,
    startDate,
    todayRow,
  }
}
