import { motion, AnimatePresence } from 'framer-motion'
import { WeeklySummaryCard } from './WeeklySummaryCard'
import type { WeekSummary } from '../../lib/weeklyStats'

interface WeeklyPopupProps {
  summary: WeekSummary | null
  visible: boolean
  onDismiss: () => void
}

export function WeeklyPopup({ summary, visible, onDismiss }: WeeklyPopupProps) {
  return (
    <AnimatePresence>
      {visible && summary && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onDismiss}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(10,10,10,0.92)',
            zIndex: 90,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            style={{ width: '100%', maxWidth: '420px' }}
          >
            <div style={{ marginBottom: '1rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>📊</div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#ffffff' }}>
                Week {summary.weekNumber} Recap
              </div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>
                Here's how you did this week
              </div>
            </div>

            <WeeklySummaryCard summary={summary} />

            <button
              onClick={onDismiss}
              style={{
                marginTop: '1rem',
                width: '100%',
                padding: '0.75rem',
                backgroundColor: '#f0e040',
                color: '#0a0a0a',
                fontWeight: 700,
                fontSize: '0.9rem',
                border: 'none',
                borderRadius: '0.625rem',
                cursor: 'pointer',
              }}
            >
              Nice. Keep going →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
