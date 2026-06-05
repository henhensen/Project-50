import { useState } from 'react'
import { motion } from 'framer-motion'
import type { HabitKey, HabitsMap, ChallengeDay } from '../../lib/types'
import { HABIT_KEYS, completionPercent } from '../../lib/types'
import { HabitToggle } from './HabitToggle'
import { EnergyRating } from './EnergyRating'

interface DailyCheckInProps {
  dayNumber: number
  existingDay: ChallengeDay | undefined
  onSave: (habits: HabitsMap, journalNote: string, energyRating: number | null) => Promise<{ error: string | null }>
}

export function DailyCheckIn({ dayNumber, existingDay, onSave }: DailyCheckInProps) {
  const [habits, setHabits] = useState<HabitsMap>(existingDay?.habits ?? {})
  const [journalNote, setJournalNote] = useState(existingDay?.journal_note ?? '')
  const [energyRating, setEnergyRating] = useState<number | null>(existingDay?.energy_rating ?? null)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const handleToggle = (key: HabitKey, value: boolean) => {
    setHabits((prev) => ({ ...prev, [key]: value }))
  }

  const handleSave = async () => {
    setSaving(true)
    setSaveError(null)
    const { error } = await onSave(habits, journalNote, energyRating)
    setSaving(false)
    if (error) setSaveError(error)
    // Parent controls what happens after save (celebration, lock, etc.)
  }

  const pct = completionPercent(habits)
  const doneCount = HABIT_KEYS.filter((k) => habits[k]).length

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Progress bar */}
      <div style={{ marginBottom: '1.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>
            {doneCount} / {HABIT_KEYS.length} habits
          </span>
          <span
            style={{
              fontSize: '0.9rem',
              fontWeight: 700,
              color: pct === 100 ? '#4ade80' : pct > 0 ? '#f0e040' : 'rgba(255,255,255,0.3)',
            }}
          >
            {pct}%
          </span>
        </div>
        <div style={{ height: '4px', borderRadius: '9999px', backgroundColor: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
          <motion.div
            animate={{ width: `${pct}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            style={{
              height: '100%',
              borderRadius: '9999px',
              backgroundColor: pct === 100 ? '#4ade80' : '#f0e040',
            }}
          />
        </div>
      </div>

      {/* Habit list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.75rem' }}>
        {HABIT_KEYS.map((key) => (
          <HabitToggle
            key={key}
            habitKey={key}
            checked={habits[key] ?? false}
            onChange={handleToggle}
          />
        ))}
      </div>

      {/* Energy rating */}
      <div style={{ marginBottom: '1.75rem' }}>
        <EnergyRating value={energyRating} onChange={setEnergyRating} />
      </div>

      {/* Journal note */}
      <div style={{ marginBottom: '1.75rem' }}>
        <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.5rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          Journal note
        </label>
        <textarea
          value={journalNote}
          onChange={(e) => setJournalNote(e.target.value)}
          placeholder="How did today go? What did you learn? What will you improve tomorrow?"
          rows={4}
          style={{
            width: '100%',
            backgroundColor: '#111111',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '0.625rem',
            color: '#ffffff',
            fontSize: '0.9rem',
            padding: '0.875rem 1rem',
            resize: 'vertical',
            outline: 'none',
            fontFamily: 'inherit',
            lineHeight: 1.6,
            transition: 'border-color 0.2s',
          }}
          onFocus={(e) => (e.target.style.borderColor = 'rgba(240,224,64,0.4)')}
          onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
        />
      </div>

      {/* Save button */}
      {saveError && <p style={{ color: '#f87171', fontSize: '0.85rem', marginBottom: '0.75rem' }}>{saveError}</p>}
      <motion.button
        onClick={handleSave}
        disabled={saving}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        style={{
          width: '100%',
          padding: '0.875rem',
          borderRadius: '0.625rem',
          border: 'none',
          backgroundColor: '#f0e040',
          color: '#0a0a0a',
          fontWeight: 700,
          fontSize: '0.95rem',
          cursor: saving ? 'not-allowed' : 'pointer',
          opacity: saving ? 0.7 : 1,
        }}
      >
        {saving ? 'Saving…' : existingDay ? `Update Day ${dayNumber}` : `Save Day ${dayNumber}`}
      </motion.button>
    </motion.div>
  )
}
