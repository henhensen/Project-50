import { motion } from 'framer-motion'
import { useChallenge } from '../hooks/useChallenge'
import { JournalList } from '../components/Journal/JournalList'

export function Journal() {
  const { days, loading } = useChallenge()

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
            Journal
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
            {days.length > 0
              ? `${days.length} day${days.length === 1 ? '' : 's'} logged — your story so far.`
              : 'Your entries will appear here after your first check-in.'}
          </p>
        </motion.div>

        {loading ? (
          <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.3)', padding: '4rem 0' }}>Loading…</div>
        ) : (
          <JournalList days={days} />
        )}
      </div>
    </div>
  )
}
