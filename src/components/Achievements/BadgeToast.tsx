import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BADGE_DEFS } from '../../hooks/useAchievements'
import type { BadgeKey } from '../../hooks/useAchievements'

interface BadgeToastProps {
  badgeKeys: BadgeKey[]
  onDismiss: () => void
}

const AUTO_DISMISS_MS = 4500

export function BadgeToast({ badgeKeys, onDismiss }: BadgeToastProps) {
  useEffect(() => {
    if (badgeKeys.length === 0) return
    const id = setTimeout(onDismiss, AUTO_DISMISS_MS)
    return () => clearTimeout(id)
  }, [badgeKeys, onDismiss])

  const badges = BADGE_DEFS.filter((b) => badgeKeys.includes(b.key))

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '1.5rem',
        left: 0,
        right: 0,
        zIndex: 90,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        pointerEvents: 'none',
      }}
    >
      <AnimatePresence>
        {badges.map((badge) => (
          <motion.div
            key={badge.key}
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            onClick={onDismiss}
            style={{
              pointerEvents: 'auto',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              backgroundColor: 'rgba(17,17,17,0.96)',
              border: '1px solid rgba(240,224,64,0.4)',
              borderRadius: '9999px',
              padding: '0.6rem 1.1rem 0.6rem 0.75rem',
              boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <span style={{ fontSize: '1.5rem', lineHeight: 1 }}>{badge.icon}</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em' }}>
                BADGE UNLOCKED
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#f0e040' }}>
                {badge.label}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
