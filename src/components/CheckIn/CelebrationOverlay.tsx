import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { getQuoteForDay } from '../../lib/quotes'

interface CelebrationOverlayProps {
  dayNumber: number
  visible: boolean
  onDismiss: () => void
}

export function CelebrationOverlay({ dayNumber, visible, onDismiss }: CelebrationOverlayProps) {
  useEffect(() => {
    if (!visible) return

    // Fire confetti
    const fire = (particleRatio: number, opts: confetti.Options) => {
      confetti({
        ...opts,
        origin: { y: 0.7 },
        particleCount: Math.floor(200 * particleRatio),
      })
    }

    const timeout = setTimeout(() => {
      fire(0.25, { spread: 26, startVelocity: 55, colors: ['#f0e040', '#4ade80', '#ffffff'] })
      fire(0.2,  { spread: 60, colors: ['#f0e040', '#4ade80'] })
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8, colors: ['#ffffff', '#f0e040'] })
      fire(0.1,  { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 })
      fire(0.1,  { spread: 120, startVelocity: 45 })
    }, 200)

    return () => clearTimeout(timeout)
  }, [visible])

  const quote = getQuoteForDay(dayNumber)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onDismiss}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(10,10,10,0.96)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            cursor: 'pointer',
          }}
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              textAlign: 'center',
              maxWidth: '360px',
            }}
          >
            {/* Fire emoji */}
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              style={{ fontSize: '4rem', lineHeight: 1, marginBottom: '1.25rem' }}
            >
              🔥
            </motion.div>

            {/* Day */}
            <div
              style={{
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                color: 'rgba(255,255,255,0.4)',
                marginBottom: '0.5rem',
                textTransform: 'uppercase',
              }}
            >
              Day {dayNumber} — Perfect
            </div>

            {/* Quote */}
            <div
              style={{
                fontSize: '2rem',
                fontWeight: 900,
                letterSpacing: '-0.03em',
                color: '#f0e040',
                lineHeight: 1.15,
                marginBottom: '2rem',
              }}
            >
              {quote}
            </div>

            {/* Dismiss */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onDismiss}
              style={{
                padding: '0.75rem 2.5rem',
                backgroundColor: '#f0e040',
                color: '#0a0a0a',
                fontWeight: 700,
                fontSize: '0.9rem',
                border: 'none',
                borderRadius: '9999px',
                cursor: 'pointer',
              }}
            >
              Keep going →
            </motion.button>

            <p style={{ marginTop: '1rem', fontSize: '0.75rem', color: 'rgba(255,255,255,0.2)' }}>
              tap anywhere to close
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
