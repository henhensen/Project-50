import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { ChallengeDay } from '../../lib/types'
import { HABIT_KEYS, HABIT_LABELS, completionPercent } from '../../lib/types'

interface JournalListProps {
  days: ChallengeDay[]
}

export function JournalList({ days }: JournalListProps) {
  const [expanded, setExpanded] = useState<number | null>(null)

  const entries = [...days]
    .filter((d) => d.journal_note || Object.values(d.habits).some(Boolean))
    .sort((a, b) => b.day_number - a.day_number)

  if (entries.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem 0', color: 'rgba(255,255,255,0.3)' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>📓</div>
        <p>No entries yet. Complete your first day to see it here.</p>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {entries.map((day) => {
        const pct = completionPercent(day.habits)
        const isOpen = expanded === day.day_number
        const doneHabits = HABIT_KEYS.filter((k) => day.habits[k])

        return (
          <motion.div
            key={day.day_number}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              backgroundColor: '#111111',
              border: `1px solid ${isOpen ? 'rgba(240,224,64,0.25)' : 'rgba(255,255,255,0.08)'}`,
              borderRadius: '0.75rem',
              overflow: 'hidden',
              transition: 'border-color 0.2s',
            }}
          >
            {/* Header row */}
            <button
              onClick={() => setExpanded(isOpen ? null : day.day_number)}
              style={{
                width: '100%',
                padding: '0.875rem 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              {/* Day badge */}
              <div
                style={{
                  flexShrink: 0,
                  width: '2.25rem',
                  height: '2.25rem',
                  borderRadius: '0.4rem',
                  backgroundColor: pct === 100 ? 'rgba(74,222,128,0.15)' : 'rgba(255,255,255,0.06)',
                  border: `1px solid ${pct === 100 ? 'rgba(74,222,128,0.3)' : 'rgba(255,255,255,0.1)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: pct === 100 ? '#4ade80' : 'rgba(255,255,255,0.5)',
                }}
              >
                {day.day_number}
              </div>

              {/* Day info */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#ffffff' }}>
                    Day {day.day_number}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>{day.date}</span>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.1rem' }}>
                  {doneHabits.length}/{HABIT_KEYS.length} habits · {pct}%
                </div>
              </div>

              {/* Progress pip */}
              <div style={{ display: 'flex', gap: '2px' }}>
                {HABIT_KEYS.map((k) => (
                  <div
                    key={k}
                    style={{
                      width: '4px',
                      height: '14px',
                      borderRadius: '2px',
                      backgroundColor: day.habits[k] ? '#4ade80' : 'rgba(255,255,255,0.1)',
                    }}
                  />
                ))}
              </div>

              {/* Chevron */}
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.75rem', flexShrink: 0 }}
              >
                ▼
              </motion.span>
            </button>

            {/* Expanded content */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ overflow: 'hidden' }}
                >
                  <div
                    style={{
                      padding: '0 1rem 1rem',
                      borderTop: '1px solid rgba(255,255,255,0.06)',
                      paddingTop: '0.875rem',
                    }}
                  >
                    {/* Habits checklist */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '0.35rem',
                        marginBottom: day.journal_note ? '1rem' : '0',
                      }}
                    >
                      {HABIT_KEYS.map((k) => (
                        <div
                          key={k}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            fontSize: '0.78rem',
                            color: day.habits[k] ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.25)',
                          }}
                        >
                          <span>{day.habits[k] ? '✓' : '○'}</span>
                          {HABIT_LABELS[k]}
                        </div>
                      ))}
                    </div>

                    {/* Journal note */}
                    {day.journal_note && (
                      <div
                        style={{
                          backgroundColor: '#1a1a1a',
                          borderRadius: '0.5rem',
                          padding: '0.75rem',
                          fontSize: '0.875rem',
                          color: 'rgba(255,255,255,0.7)',
                          lineHeight: 1.65,
                          whiteSpace: 'pre-wrap',
                        }}
                      >
                        {day.journal_note}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )
      })}
    </div>
  )
}
