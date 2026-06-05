import { motion } from 'framer-motion'
import type { ChallengeDay } from '../../lib/types'
import { completionPercent, getCurrentPhase } from '../../lib/types'
import { useNavigate } from 'react-router-dom'

interface DayGridProps {
  days: ChallengeDay[]
  currentDay: number
}

function getDayColor(pct: number): string {
  if (pct === 0) return 'rgba(255,255,255,0.06)'
  if (pct < 40)  return 'rgba(240,224,64,0.25)'
  if (pct < 80)  return 'rgba(240,224,64,0.55)'
  return '#4ade80'
}

export function DayGrid({ days, currentDay }: DayGridProps) {
  const navigate = useNavigate()
  const dayMap = new Map(days.map((d) => [d.day_number, d]))

  return (
    <div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(10, 1fr)',
          gap: '0.5rem',
        }}
      >
        {Array.from({ length: 50 }, (_, i) => i + 1).map((n) => {
          const day = dayMap.get(n)
          const pct = day ? completionPercent(day.habits) : 0
          const phase = getCurrentPhase(n)
          const isToday = n === currentDay
          const isMissed = n < currentDay && pct < 100

          const background = isMissed ? 'rgba(248,113,113,0.12)' : getDayColor(pct)
          const border = isToday
            ? '2px solid #f0e040'
            : isMissed
            ? '1px solid rgba(248,113,113,0.4)'
            : '1px solid rgba(255,255,255,0.08)'

          return (
            <motion.button
              key={n}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: n * 0.012, type: 'spring', stiffness: 300, damping: 20 }}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/today')}
              title={`Day ${n} — ${phase.label}${day ? ` (${pct}%)` : isMissed ? ' (missed)' : ''}`}
              style={{
                aspectRatio: '1',
                borderRadius: '0.35rem',
                backgroundColor: background,
                border,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.65rem',
                fontWeight: 700,
                color: pct > 0 ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.3)',
                position: 'relative',
              }}
            >
              {n}
            </motion.button>
          )
        })}
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '1.25rem', marginTop: '1rem', alignItems: 'center' }}>
        {[
          { color: 'rgba(255,255,255,0.06)', label: 'Not started' },
          { color: 'rgba(240,224,64,0.35)',  label: 'Partial'     },
          { color: '#4ade80',                label: 'Complete'    },
        ].map(({ color, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <div
              style={{
                width: '0.75rem',
                height: '0.75rem',
                borderRadius: '0.2rem',
                backgroundColor: color,
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            />
            <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
