import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useChallenge } from '../hooks/useChallenge'
import { useStreak } from '../hooks/useStreak'
import { useAchievements } from '../hooks/useAchievements'
import { DayGrid } from '../components/Dashboard/DayGrid'
import { StatsBar } from '../components/Dashboard/StatsBar'
import { BadgeGrid } from '../components/Achievements/BadgeGrid'
import { getCurrentPhase } from '../lib/types'
import { useNavigate } from 'react-router-dom'

export function Dashboard() {
  const { days, loading, error, currentDayNumber } = useChallenge()
  const { currentStreak, longestStreak, totalCompleted } = useStreak(days)
  const { unlockedKeys } = useAchievements(days, currentStreak)
  const navigate = useNavigate()

  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.06])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const phase = getCurrentPhase(currentDayNumber)
  const progressPct = Math.round((totalCompleted / 50) * 100)

  return (
    <div style={{ backgroundColor: '#0a0a0a', minHeight: '100vh' }}>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <div
        ref={heroRef}
        style={{
          position: 'relative',
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Ambient glow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 80% 50% at 50% 60%, rgba(240,224,64,0.07) 0%, transparent 65%)',
            pointerEvents: 'none',
          }}
        />

        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity, textAlign: 'center', padding: '0 1.5rem' }}
        >
          {/* Phase badge */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              backgroundColor: 'rgba(240,224,64,0.1)',
              border: '1px solid rgba(240,224,64,0.25)',
              borderRadius: '9999px',
              padding: '0.3rem 0.875rem',
              fontSize: '0.78rem',
              fontWeight: 600,
              color: '#f0e040',
              marginBottom: '1.5rem',
              letterSpacing: '0.06em',
            }}
          >
            {phase.icon} {phase.label.toUpperCase()} · DAYS {phase.startDay}–{phase.endDay}
          </motion.div>

          {/* Big counter */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 100 }}
            style={{
              fontSize: 'clamp(5rem, 18vw, 11rem)',
              fontWeight: 900,
              letterSpacing: '-0.05em',
              lineHeight: 0.9,
              color: '#ffffff',
            }}
          >
            {totalCompleted}
            <span style={{ color: 'rgba(255,255,255,0.18)', fontSize: '60%' }}>/50</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            style={{
              marginTop: '1.25rem',
              fontSize: '1.05rem',
              color: 'rgba(255,255,255,0.45)',
              letterSpacing: '0.02em',
            }}
          >
            {totalCompleted === 0
              ? "Your journey begins today."
              : totalCompleted === 50
              ? "You finished. Legendary."
              : `${50 - totalCompleted} days left. Keep the streak alive.`}
          </motion.p>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            style={{
              marginTop: '2rem',
              width: '280px',
              height: '3px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(255,255,255,0.08)',
              overflow: 'hidden',
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${progressPct}%`,
                backgroundColor: '#f0e040',
                borderRadius: '9999px',
                transition: 'width 0.8s cubic-bezier(0.16,1,0.3,1)',
              }}
            />
          </motion.div>

          {/* CTA */}
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            onClick={() => navigate('/today')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            style={{
              marginTop: '2.5rem',
              padding: '0.75rem 2rem',
              backgroundColor: '#f0e040',
              color: '#0a0a0a',
              fontWeight: 700,
              fontSize: '0.95rem',
              border: 'none',
              borderRadius: '9999px',
              cursor: 'pointer',
              letterSpacing: '0.03em',
            }}
          >
            Check In Today →
          </motion.button>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{
            position: 'absolute',
            bottom: '2rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'rgba(255,255,255,0.2)',
            fontSize: '0.7rem',
            letterSpacing: '0.1em',
          }}
        >
          <span>SCROLL</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            style={{ fontSize: '1rem' }}
          >
            ↓
          </motion.div>
        </motion.div>
      </div>

      {/* ── Content below fold ───────────────────────────────── */}
      <div style={{ maxWidth: '64rem', margin: '0 auto', padding: '4rem 1.5rem 6rem' }}>
        {error && (
          <div style={{
            backgroundColor: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)',
            borderRadius: '0.625rem', padding: '0.75rem 1rem', marginBottom: '1.5rem',
            color: '#f87171', fontSize: '0.85rem',
          }}>
            Couldn’t load your data: {error}
          </div>
        )}
        {loading ? (
          <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.3)', padding: '4rem 0' }}>
            Loading…
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {/* Stats */}
            <section>
              <h2
                style={{
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  color: 'rgba(255,255,255,0.3)',
                  marginBottom: '1rem',
                  textTransform: 'uppercase',
                }}
              >
                Stats
              </h2>
              <StatsBar
                currentStreak={currentStreak}
                longestStreak={longestStreak}
                totalCompleted={totalCompleted}
                currentDay={currentDayNumber}
              />
            </section>

            {/* 50-day grid */}
            <section>
              <h2
                style={{
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  color: 'rgba(255,255,255,0.3)',
                  marginBottom: '1rem',
                  textTransform: 'uppercase',
                }}
              >
                50-Day Grid
              </h2>
              <DayGrid days={days} currentDay={currentDayNumber} />
            </section>

            {/* Badges */}
            <section>
              <h2
                style={{
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  color: 'rgba(255,255,255,0.3)',
                  marginBottom: '1rem',
                  textTransform: 'uppercase',
                }}
              >
                Achievements
              </h2>
              <BadgeGrid unlockedKeys={unlockedKeys} />
            </section>
          </div>
        )}
      </div>
    </div>
  )
}
