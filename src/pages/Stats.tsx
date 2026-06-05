import { motion } from 'framer-motion'
import { useChallenge } from '../hooks/useChallenge'
import { useStreak } from '../hooks/useStreak'
import { useAchievements } from '../hooks/useAchievements'
import { WeeklySummaryCard } from '../components/Summary/WeeklySummaryCard'
import { BadgeGrid } from '../components/Achievements/BadgeGrid'
import { computeAllWeekSummaries } from '../lib/weeklyStats'

export function Stats() {
  const { days, loading } = useChallenge()
  const { currentStreak, longestStreak, totalCompleted } = useStreak(days)
  const { unlockedKeys } = useAchievements(days, currentStreak)
  const weeklySummaries = computeAllWeekSummaries(days)

  return (
    <div style={{ backgroundColor: '#0a0a0a', minHeight: '100vh' }}>
      <div style={{ maxWidth: '40rem', margin: '0 auto', padding: '6rem 1.5rem 4rem' }}>

        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-0.04em', color: '#ffffff', lineHeight: 1, marginBottom: '0.4rem' }}>
            Stats
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
            Your full picture — habits, streaks, energy, badges.
          </p>
        </motion.div>

        {loading ? (
          <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.3)', padding: '4rem 0' }}>Loading…</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

            {/* All-time numbers */}
            <section>
              <SectionLabel>All-time</SectionLabel>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                {[
                  { label: 'Days done',      value: `${totalCompleted}/50`, color: '#4ade80' },
                  { label: 'Current streak', value: `${currentStreak}d`,    color: '#f0e040' },
                  { label: 'Longest streak', value: `${longestStreak}d`,    color: 'rgba(255,255,255,0.6)' },
                ].map(({ label, value, color }) => (
                  <div key={label} style={{
                    backgroundColor: '#111111',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '0.75rem',
                    padding: '1rem',
                  }}>
                    <div style={{ fontSize: '1.75rem', fontWeight: 900, letterSpacing: '-0.04em', color }}>{value}</div>
                    <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.2rem' }}>{label}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Badges */}
            <section>
              <SectionLabel>Achievements</SectionLabel>
              <BadgeGrid unlockedKeys={unlockedKeys} />
            </section>

            {/* Weekly summaries */}
            {weeklySummaries.length > 0 && (
              <section>
                <SectionLabel>Weekly breakdown</SectionLabel>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[...weeklySummaries].reverse().map((summary) => (
                    <WeeklySummaryCard key={summary.weekNumber} summary={summary} />
                  ))}
                </div>
              </section>
            )}

            {weeklySummaries.length === 0 && (
              <div style={{ textAlign: 'center', padding: '2rem 0', color: 'rgba(255,255,255,0.25)' }}>
                Complete your first 7 days to see weekly stats.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontSize: '0.7rem', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.3)',
      marginBottom: '0.875rem', textTransform: 'uppercase',
    }}>
      {children}
    </div>
  )
}
