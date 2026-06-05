import { motion } from 'framer-motion'
import type { WeekSummary } from '../../lib/weeklyStats'

interface WeeklySummaryCardProps {
  summary: WeekSummary
}

const ENERGY_COLOR = (n: number | null) => {
  if (n == null) return 'rgba(255,255,255,0.1)'
  const colors = ['', '#f87171', '#fb923c', '#facc15', '#a3e635', '#4ade80']
  return colors[n]
}

export function WeeklySummaryCard({ summary }: WeeklySummaryCardProps) {
  const {
    weekNumber, startDay, endDay,
    completionPct, perfectDays, bestDay,
    worstHabit, avgEnergy, energyByDay,
  } = summary

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        backgroundColor: '#111111',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '1rem',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Week {weekNumber}
          </div>
          <div style={{ fontWeight: 700, fontSize: '1rem', color: '#ffffff', marginTop: '0.2rem' }}>
            Days {startDay}–{endDay}
          </div>
        </div>
        <div
          style={{
            fontSize: '1.75rem',
            fontWeight: 900,
            letterSpacing: '-0.04em',
            color: completionPct >= 80 ? '#4ade80' : completionPct >= 50 ? '#f0e040' : '#f87171',
          }}
        >
          {completionPct}%
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
        {[
          { label: 'Perfect days', value: `${perfectDays}` },
          { label: 'Best day',     value: bestDay ? `Day ${bestDay}` : '—' },
          { label: 'Avg energy',   value: avgEnergy != null ? `${avgEnergy}/5` : '—' },
        ].map(({ label, value }) => (
          <div
            key={label}
            style={{
              backgroundColor: '#1a1a1a',
              borderRadius: '0.5rem',
              padding: '0.625rem 0.75rem',
            }}
          >
            <div style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff' }}>{value}</div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginTop: '0.15rem' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Energy sparkline */}
      {energyByDay.some((e) => e != null) && (
        <div>
          <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Energy this week
          </div>
          <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'flex-end', height: '2rem' }}>
            {energyByDay.map((e, i) => (
              <div
                key={i}
                title={e != null ? `Day ${startDay + i}: ${e}/5` : `Day ${startDay + i}: no data`}
                style={{
                  flex: 1,
                  height: e != null ? `${(e / 5) * 100}%` : '15%',
                  borderRadius: '2px',
                  backgroundColor: ENERGY_COLOR(e),
                  minHeight: '4px',
                  transition: 'height 0.3s',
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Worst habit */}
      {worstHabit && (
        <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)' }}>
          <span style={{ color: '#f87171' }}>⚠</span> Most missed:{' '}
          <span style={{ color: 'rgba(255,255,255,0.65)' }}>{worstHabit}</span>
        </div>
      )}
    </motion.div>
  )
}
