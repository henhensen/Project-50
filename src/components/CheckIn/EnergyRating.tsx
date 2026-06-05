import { motion } from 'framer-motion'

interface EnergyRatingProps {
  value: number | null
  onChange: (rating: number) => void
}

const ENERGY_LABELS: Record<number, string> = {
  1: 'Drained',
  2: 'Low',
  3: 'Okay',
  4: 'Good',
  5: 'On fire',
}

const ENERGY_COLORS: Record<number, string> = {
  1: '#f87171',
  2: '#fb923c',
  3: '#facc15',
  4: '#a3e635',
  5: '#4ade80',
}

export function EnergyRating({ value, onChange }: EnergyRatingProps) {
  return (
    <div>
      <label
        style={{
          display: 'block',
          fontSize: '0.8rem',
          color: 'rgba(255,255,255,0.4)',
          marginBottom: '0.625rem',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}
      >
        Energy today
      </label>

      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        {[1, 2, 3, 4, 5].map((n) => {
          const isSelected = value === n
          const color = ENERGY_COLORS[n]
          return (
            <motion.button
              key={n}
              onClick={() => onChange(n)}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              style={{
                width: '2.5rem',
                height: '2.5rem',
                borderRadius: '50%',
                border: `2px solid ${isSelected ? color : 'rgba(255,255,255,0.12)'}`,
                backgroundColor: isSelected ? `${color}22` : 'transparent',
                color: isSelected ? color : 'rgba(255,255,255,0.35)',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'border-color 0.2s, background-color 0.2s, color 0.2s',
              }}
            >
              {n}
            </motion.button>
          )
        })}

        {value != null && (
          <motion.span
            key={value}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              fontSize: '0.8rem',
              color: ENERGY_COLORS[value],
              fontWeight: 600,
              marginLeft: '0.25rem',
            }}
          >
            {ENERGY_LABELS[value]}
          </motion.span>
        )}
      </div>
    </div>
  )
}
