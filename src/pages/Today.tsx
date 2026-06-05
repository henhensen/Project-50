import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useChallenge } from '../hooks/useChallenge'
import { useStreak } from '../hooks/useStreak'
import { useAchievements } from '../hooks/useAchievements'
import { DailyCheckIn } from '../components/CheckIn/DailyCheckIn'
import { CelebrationOverlay } from '../components/CheckIn/CelebrationOverlay'
import { BadgeToast } from '../components/Achievements/BadgeToast'
import { WeeklyPopup } from '../components/Summary/WeeklyPopup'
import type { ChallengeDay, HabitsMap } from '../lib/types'
import { getCurrentPhase, HABIT_KEYS } from '../lib/types'
import { computeStreak, isDayComplete } from '../lib/streak'
import {
  isCheckInOpen,
  secondsUntilCheckInOpen,
  formatCountdown,
  isSundayMYT,
} from '../lib/time'
import { getQuoteForDay } from '../lib/quotes'
import { computeWeekSummary } from '../lib/weeklyStats'

const allSeven = (habits: HabitsMap) => HABIT_KEYS.every((k) => habits[k] === true)

export function Today() {
  const { days, loading, error, upsertDay, currentDayNumber, todayRow } = useChallenge()
  const { currentStreak } = useStreak(days)
  const { checkAndUnlock, newlyUnlocked, clearNewlyUnlocked } = useAchievements(days, currentStreak)

  const [showCelebration, setShowCelebration] = useState(false)
  const [showWeeklyPopup, setShowWeeklyPopup] = useState(false)
  const [countdown, setCountdown] = useState(secondsUntilCheckInOpen())

  // Tick countdown every second while locked
  useEffect(() => {
    if (isCheckInOpen()) return
    const id = setInterval(() => {
      const secs = secondsUntilCheckInOpen()
      setCountdown(secs)
      if (secs === 0) clearInterval(id)
    }, 1000)
    return () => clearInterval(id)
  }, [])

  const phase = getCurrentPhase(currentDayNumber)
  const open = isCheckInOpen()
  const completedToday = todayRow ? isDayComplete(todayRow) : false

  const weekNumber = Math.ceil(currentDayNumber / 7)
  const weeklySummary = isSundayMYT() ? computeWeekSummary(days, weekNumber) : null

  const handleSave = async (habits: HabitsMap, journalNote: string, energyRating: number | null) => {
    const wasComplete = todayRow ? isDayComplete(todayRow) : false
    const result = await upsertDay(currentDayNumber, habits, journalNote, energyRating)

    if (!result.error && result.day) {
      // Build fresh data so badges check against the just-saved state.
      const nextDays = mergeDay(days, result.day)
      const nextStreak = computeStreak(nextDays).currentStreak
      await checkAndUnlock(nextDays, nextStreak)

      const isCompleteNow = allSeven(habits)
      if (!wasComplete && isCompleteNow) {
        setShowCelebration(true)
      } else if (isSundayMYT() && weeklySummary) {
        setShowWeeklyPopup(true)
      }
    }
    return { error: result.error }
  }

  const handleCelebrationDismiss = () => {
    setShowCelebration(false)
    if (isSundayMYT() && weeklySummary) setShowWeeklyPopup(true)
  }

  return (
    <div style={{ backgroundColor: '#0a0a0a', minHeight: '100vh' }}>
      <div style={{ maxWidth: '40rem', margin: '0 auto', padding: '6rem 1.5rem 4rem' }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '0.4rem' }}>
            <h1 style={{ fontSize: '3rem', fontWeight: 900, letterSpacing: '-0.04em', color: '#ffffff', lineHeight: 1 }}>
              Day {currentDayNumber}
            </h1>
            <span style={{
              fontSize: '0.78rem', fontWeight: 600, color: '#f0e040',
              backgroundColor: 'rgba(240,224,64,0.1)', border: '1px solid rgba(240,224,64,0.2)',
              borderRadius: '9999px', padding: '0.2rem 0.6rem', letterSpacing: '0.05em',
            }}>
              {phase.icon} {phase.label}
            </span>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
            {phase.description}
          </p>
        </motion.div>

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
          <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.3)', padding: '4rem 0' }}>Loading…</div>
        ) : !open ? (
          <LockedState countdown={countdown} />
        ) : (
          <>
            {completedToday && <CompletedBanner dayNumber={currentDayNumber} />}
            <DailyCheckIn
              dayNumber={currentDayNumber}
              existingDay={todayRow}
              onSave={handleSave}
            />
          </>
        )}
      </div>

      <CelebrationOverlay
        dayNumber={currentDayNumber}
        visible={showCelebration}
        onDismiss={handleCelebrationDismiss}
      />
      <WeeklyPopup
        summary={weeklySummary}
        visible={showWeeklyPopup}
        onDismiss={() => setShowWeeklyPopup(false)}
      />
      <BadgeToast badgeKeys={newlyUnlocked} onDismiss={clearNewlyUnlocked} />
    </div>
  )
}

// ── Helpers ───────────────────────────────────────────────────

function mergeDay(days: ChallengeDay[], saved: ChallengeDay): ChallengeDay[] {
  const idx = days.findIndex((d) => d.day_number === saved.day_number)
  if (idx >= 0) {
    const next = [...days]
    next[idx] = saved
    return next
  }
  return [...days, saved]
}

// ── Sub-components ────────────────────────────────────────────

function CompletedBanner({ dayNumber }: { dayNumber: number }) {
  const quote = getQuoteForDay(dayNumber)
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        backgroundColor: 'rgba(74,222,128,0.08)',
        border: '1px solid rgba(74,222,128,0.3)',
        borderRadius: '0.75rem',
        padding: '1rem 1.25rem',
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.85rem',
      }}
    >
      <span style={{ fontSize: '1.5rem', lineHeight: 1 }}>✅</span>
      <div>
        <div style={{ fontWeight: 700, color: '#4ade80', fontSize: '0.95rem' }}>
          Day {dayNumber} complete — {quote}
        </div>
        <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.15rem' }}>
          You can still adjust anything until midnight.
        </div>
      </div>
    </motion.div>
  )
}

function LockedState({ countdown }: { countdown: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{ textAlign: 'center', padding: '3rem 0' }}
    >
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</div>
      <div style={{ fontWeight: 700, fontSize: '1.25rem', color: '#ffffff', marginBottom: '0.5rem' }}>
        Check-in unlocks at 5:00 AM
      </div>
      <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.4)', marginBottom: '1.5rem' }}>
        Malaysia / Singapore time
      </div>
      <div
        style={{
          display: 'inline-block',
          fontWeight: 900,
          fontSize: '2.25rem',
          letterSpacing: '-0.04em',
          color: '#f0e040',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {formatCountdown(countdown)}
      </div>
      <p style={{ marginTop: '1.5rem', fontSize: '0.8rem', color: 'rgba(255,255,255,0.25)' }}>
        Get some rest. Tomorrow, you show up again.
      </p>
    </motion.div>
  )
}
