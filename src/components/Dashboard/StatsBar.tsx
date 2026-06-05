import { motion, useSpring, useTransform, useMotionValue } from 'framer-motion'
import { useEffect } from 'react'
import { getCurrentPhase, PHASES } from '../../lib/types'

interface StatsBarProps {
  currentStreak: number
  longestStreak: number
  totalCompleted: number
  currentDay: number
}

function AnimatedNumber({ value }: { value: number }) {
  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { stiffness: 80, damping: 18 })
  const display = useTransform(spring, (v) => Math.round(v).toString())

  useEffect(() => {
    motionVal.set(value)
  }, [value, motionVal])

  return <motion.span>{display}</motion.span>
}

export function StatsBar({ currentStreak, longestStreak, totalCompleted, currentDay }: StatsBarProps) {
  const phase = getCurrentPhase(currentDay > 50 ? 50 : currentDay)
  const phaseIndex = PHASES.findIndex((p) => p.label === phase.label)

  const stats = [
    { label: 'Current Streak', value: currentStreak, suffix: 'd', accent: '#f0e040' },
    { label: 'Longest Streak', value: longestStreak, suffix: 'd', accent: 'rgba(255,255,255,0.6)' },
    { label: 'Days Done',      value: totalCompleted, suffix: '/50', accent: '#4ade80' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        {stats.map(({ label, value, suffix, accent }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 + 0.2 }}
            style={{
              backgroundColor: '#111111',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '0.75rem',
              padding: '1.25rem',
            }}
          >
            <div
              style={{
                fontSize: '2.75rem',
                fontWeight: 900,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                color: accent,
                display: 'flex',
                alignItems: 'baseline',
                gap: '0.1rem',
              }}
            >
              <AnimatedNumber value={value} />
              <span style={{ fontSize: '1rem', fontWeight: 600, color: 'rgba(255,255,255,0.3)' }}>
                {suffix}
              </span>
            </div>
            <div style={{ marginTop: '0.4rem', fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)' }}>
              {label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Phase progress rail */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{
          backgroundColor: '#111111',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '0.75rem',
          padding: '1rem 1.25rem',
        }}
      >
        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.75rem' }}>
          CURRENT PHASE
        </div>
        <div style={{ display: 'flex', gap: '0.375rem', alignItems: 'center' }}>
          {PHASES.map((p, idx) => {
            const isActive = idx === phaseIndex
            const isDone = idx < phaseIndex
            return (
              <div key={p.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <motion.div
                  style={{
                    height: '0.25rem',
                    borderRadius: '9999px',
                    backgroundColor: isDone
                      ? '#4ade80'
                      : isActive
                      ? '#f0e040'
                      : 'rgba(255,255,255,0.1)',
                  }}
                  initial={false}
                  animate={{ scaleX: isActive || isDone ? 1 : 1 }}
                />
                <span
                  style={{
                    fontSize: '0.65rem',
                    color: isActive
                      ? '#f0e040'
                      : isDone
                      ? 'rgba(255,255,255,0.5)'
                      : 'rgba(255,255,255,0.2)',
                    fontWeight: isActive ? 700 : 400,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {p.icon} {p.label}
                </span>
              </div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}
