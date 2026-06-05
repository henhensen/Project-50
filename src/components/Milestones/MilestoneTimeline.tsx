import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Milestone } from '../../lib/types'
import { PHASES } from '../../lib/types'

interface MilestoneTimelineProps {
  milestones: Milestone[]
  completedDays: number
  onAdd: (dayNumber: number, title: string, description: string) => Promise<{ error: string | null }>
  onDelete: (id: string) => Promise<{ error: string | null }>
}

export function MilestoneTimeline({ milestones, completedDays, onAdd, onDelete }: MilestoneTimelineProps) {
  const [showForm, setShowForm] = useState(false)
  const [formDay, setFormDay] = useState(completedDays || 1)
  const [formTitle, setFormTitle] = useState('')
  const [formDesc, setFormDesc] = useState('')
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const handleAdd = async () => {
    if (!formTitle.trim()) { setFormError('Title is required'); return }
    setSaving(true)
    setFormError(null)
    const { error } = await onAdd(formDay, formTitle.trim(), formDesc.trim())
    setSaving(false)
    if (error) {
      setFormError(error)
    } else {
      setFormTitle('')
      setFormDesc('')
      setShowForm(false)
    }
  }

  return (
    <div>
      {/* Phase rail */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        {PHASES.map((phase, pIdx) => {
          const isDone = completedDays >= phase.endDay
          const isActive = completedDays >= phase.startDay && completedDays <= phase.endDay
          const phaseMilestones = milestones.filter(
            (m) => m.day_number >= phase.startDay && m.day_number <= phase.endDay
          )

          return (
            <motion.div
              key={phase.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: pIdx * 0.1 }}
              style={{ display: 'flex', gap: '1rem' }}
            >
              {/* Timeline spine */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                <div
                  style={{
                    width: '2.25rem',
                    height: '2.25rem',
                    borderRadius: '50%',
                    backgroundColor: isDone ? '#4ade80' : isActive ? '#f0e040' : 'rgba(255,255,255,0.08)',
                    border: `2px solid ${isDone ? '#4ade80' : isActive ? '#f0e040' : 'rgba(255,255,255,0.15)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1rem',
                    flexShrink: 0,
                  }}
                >
                  {phase.icon}
                </div>
                {pIdx < PHASES.length - 1 && (
                  <div
                    style={{
                      width: '2px',
                      flex: 1,
                      minHeight: '2.5rem',
                      backgroundColor: isDone ? '#4ade80' : 'rgba(255,255,255,0.08)',
                    }}
                  />
                )}
              </div>

              {/* Content */}
              <div style={{ paddingBottom: pIdx < PHASES.length - 1 ? '1.75rem' : '0', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.35rem' }}>
                  <span
                    style={{
                      fontWeight: 700,
                      fontSize: '1rem',
                      color: isActive ? '#f0e040' : isDone ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.35)',
                    }}
                  >
                    {phase.label}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.25)' }}>
                    Day {phase.startDay}–{phase.endDay}
                  </span>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.2rem' }}>
                  {phase.description}
                </p>

                {/* User milestones in this phase */}
                <AnimatePresence>
                  {phaseMilestones.map((m) => (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      style={{
                        marginTop: '0.625rem',
                        backgroundColor: '#111111',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '0.5rem',
                        padding: '0.625rem 0.875rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '0.5rem',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#ffffff' }}>
                          🏆 {m.title}
                          <span style={{ fontWeight: 400, color: 'rgba(255,255,255,0.35)', marginLeft: '0.4rem' }}>
                            Day {m.day_number}
                          </span>
                        </div>
                        {m.description && (
                          <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', marginTop: '0.2rem' }}>
                            {m.description}
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => onDelete(m.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'rgba(255,255,255,0.2)',
                          cursor: 'pointer',
                          fontSize: '1rem',
                          lineHeight: 1,
                          padding: '0 0.2rem',
                          flexShrink: 0,
                        }}
                        title="Delete milestone"
                      >
                        ×
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Add milestone button */}
      <div style={{ marginTop: '2rem' }}>
        <AnimatePresence>
          {!showForm ? (
            <motion.button
              key="add-btn"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowForm(true)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '0.75rem 1.25rem',
                backgroundColor: 'transparent',
                border: '1px dashed rgba(255,255,255,0.2)',
                borderRadius: '0.625rem',
                color: 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                fontSize: '0.875rem',
                width: '100%',
                transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(240,224,64,0.4)'
                e.currentTarget.style.color = '#f0e040'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
                e.currentTarget.style.color = 'rgba(255,255,255,0.5)'
              }}
            >
              + Add Milestone
            </motion.button>
          ) : (
            <motion.div
              key="add-form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{
                backgroundColor: '#111111',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '0.75rem',
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
              }}
            >
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: '0.3rem' }}>
                    Day
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={formDay}
                    onChange={(e) => setFormDay(Number(e.target.value))}
                    style={inputStyle}
                  />
                </div>
                <div style={{ flex: 3 }}>
                  <label style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: '0.3rem' }}>
                    Title *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Shipped first feature"
                    value={formTitle}
                    onChange={(e) => { setFormTitle(e.target.value); setFormError(null) }}
                    style={inputStyle}
                  />
                </div>
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: '0.3rem' }}>
                  Notes (optional)
                </label>
                <input
                  type="text"
                  placeholder="Brief context…"
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  style={inputStyle}
                />
              </div>
              {formError && <p style={{ color: '#f87171', fontSize: '0.82rem' }}>{formError}</p>}
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={handleAdd}
                  disabled={saving}
                  style={{
                    flex: 1,
                    padding: '0.625rem',
                    backgroundColor: '#f0e040',
                    color: '#0a0a0a',
                    fontWeight: 700,
                    fontSize: '0.875rem',
                    border: 'none',
                    borderRadius: '0.5rem',
                    cursor: saving ? 'not-allowed' : 'pointer',
                  }}
                >
                  {saving ? 'Saving…' : 'Add'}
                </button>
                <button
                  onClick={() => { setShowForm(false); setFormError(null) }}
                  style={{
                    padding: '0.625rem 1rem',
                    backgroundColor: 'transparent',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '0.5rem',
                    color: 'rgba(255,255,255,0.5)',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                  }}
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  backgroundColor: '#1a1a1a',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '0.5rem',
  color: '#ffffff',
  fontSize: '0.875rem',
  padding: '0.5rem 0.75rem',
  outline: 'none',
  fontFamily: 'inherit',
}
