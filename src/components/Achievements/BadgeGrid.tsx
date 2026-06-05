import { motion } from 'framer-motion'
import { BADGE_DEFS } from '../../hooks/useAchievements'

interface BadgeGridProps {
  unlockedKeys: Set<string>
}

export function BadgeGrid({ unlockedKeys }: BadgeGridProps) {
  return (
    <div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '0.625rem',
        }}
      >
        {BADGE_DEFS.map((badge, i) => {
          const isUnlocked = unlockedKeys.has(badge.key)
          return (
            <motion.div
              key={badge.key}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              title={badge.desc}
              style={{
                backgroundColor: isUnlocked ? 'rgba(240,224,64,0.08)' : '#111111',
                border: `1px solid ${isUnlocked ? 'rgba(240,224,64,0.3)' : 'rgba(255,255,255,0.07)'}`,
                borderRadius: '0.625rem',
                padding: '0.75rem 0.5rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.35rem',
                filter: isUnlocked ? 'none' : 'grayscale(1)',
                opacity: isUnlocked ? 1 : 0.4,
                transition: 'all 0.3s',
              }}
            >
              <span style={{ fontSize: '1.5rem', lineHeight: 1 }}>{badge.icon}</span>
              <span
                style={{
                  fontSize: '0.65rem',
                  fontWeight: 600,
                  color: isUnlocked ? '#f0e040' : 'rgba(255,255,255,0.4)',
                  textAlign: 'center',
                  lineHeight: 1.2,
                }}
              >
                {badge.label}
              </span>
            </motion.div>
          )
        })}
      </div>
      <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.25)', marginTop: '0.75rem' }}>
        {unlockedKeys.size} / {BADGE_DEFS.length} unlocked
      </p>
    </div>
  )
}
