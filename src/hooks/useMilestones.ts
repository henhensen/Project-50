import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { Milestone } from '../lib/types'
import { useAuth } from '../context/AuthContext'

export function useMilestones() {
  const { user } = useAuth()
  const [milestones, setMilestones] = useState<Milestone[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchMilestones = useCallback(async () => {
    if (!user) return
    setLoading(true)
    const { data, error } = await supabase
      .from('milestones')
      .select('*')
      .eq('user_id', user.id)
      .order('day_number', { ascending: true })

    if (error) {
      setError(error.message)
    } else {
      setMilestones(data ?? [])
    }
    setLoading(false)
  }, [user])

  useEffect(() => {
    fetchMilestones()
  }, [fetchMilestones])

  const addMilestone = useCallback(
    async (dayNumber: number, title: string, description: string) => {
      if (!user) return { error: 'Not authenticated' }

      const { data, error } = await supabase
        .from('milestones')
        .insert({
          user_id: user.id,
          day_number: dayNumber,
          title,
          description: description || null,
        })
        .select()
        .single()

      if (error) return { error: error.message }

      setMilestones((prev) =>
        [...prev, data].sort((a, b) => a.day_number - b.day_number)
      )
      return { error: null }
    },
    [user]
  )

  const deleteMilestone = useCallback(
    async (id: string) => {
      const { error } = await supabase.from('milestones').delete().eq('id', id)
      if (!error) {
        setMilestones((prev) => prev.filter((m) => m.id !== id))
      }
      return { error: error?.message ?? null }
    },
    []
  )

  return { milestones, loading, error, addMilestone, deleteMilestone, refetch: fetchMilestones }
}
