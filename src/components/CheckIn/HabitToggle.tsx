import { motion, AnimatePresence } from 'framer-motion'
import type { HabitKey } from '../../lib/types'
import { HABIT_LABELS } from '../../lib/types'

interface HabitToggleProps {
  habitKey: HabitKey
  checked: boolean
  onChange: (key: HabitKey, value: boolean) => void
}

export function HabitToggle({ habitKey, checked, onChange }: HabitToggleProps) {
  return (
    <motion.button
      layout
      onClick={() => onChange(habitKey, !checked)}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.875rem',
        width: '100%',
        padding: '0.875rem 1rem',
        borderRadius: '0.625rem',
        border: `1px solid ${checked ? 'rgba(74,222,128,0.35)' : 'rgba(255,255,255,0.08)'}`,
        backgroundColor: checked ? 'rgba(74,222,128,0.07)' : '#111111',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'border-color 0.2s, background-color 0.2s',
      }}
    >
      {/* Checkbox circle */}
      <div
        style={{
          flexShrink: 0,
          width: '1.375rem',
          height: '1.375rem',
          borderRadius: '50%',
          border: `2px solid ${checked ? '#4ade80' : 'rgba(255,255,255,0.25)'}`,
          backgroundColor: checked ? '#4ade80' : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'border-color 0.2s, background-color 0.2s',
        }}
      >
        <AnimatePresence>
          {checked && (
            <motion.svg
              key="check"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
            >
              <path
                d="M1.5 5L4 7.5L8.5 2.5"
                stroke="#0a0a0a"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          )}
        </AnimatePresence>
      </div>

      {/* Label */}
      <span
        style={{
          fontSize: '0.9rem',
          color: checked ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.6)',
          fontWeight: checked ? 500 : 400,
          textDecoration: checked ? 'none' : 'none',
          transition: 'color 0.2s',
        }}
      >
        {HABIT_LABELS[habitKey]}
      </span>
    </motion.button>
  )
}
