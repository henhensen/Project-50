import { motion } from 'framer-motion'
import { useMilestones } from '../hooks/useMilestones'
import { useChallenge } from '../hooks/useChallenge'
import { useStreak } from '../hooks/useStreak'
import { MilestoneTimeline } from '../components/Milestones/MilestoneTimeline'

export function Milestones() {
  const { milestones, loading, addMilestone, deleteMilestone } = useMilestones()
  const { days } = useChallenge()
  const { totalCompleted } = useStreak(days)

  return (
    <div style={{ backgroundColor: '#0a0a0a', minHeight: '100vh' }}>
      <div style={{ maxWidth: '40rem', margin: '0 auto', padding: '6rem 1.5rem 4rem' }}>
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '2.5rem' }}>
          <h1
            style={{
              fontSize: '2.5rem',
              fontWeight: 900,
              letterSpacing: '-0.04em',
              color: '#ffffff',
              lineHeight: 1,
              marginBottom: '0.4rem',
            }}
          >
            Milestones
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
            Your journey through 5 phases. Mark moments that matter.
          </p>
        </motion.div>

        {loading ? (
          <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.3)', padding: '4rem 0' }}>Loading…</div>
        ) : (
          <MilestoneTimeline
            milestones={milestones}
            completedDays={totalCompleted}
            onAdd={addMilestone}
            onDelete={deleteMilestone}
          />
        )}
      </div>
    </div>
  )
}
