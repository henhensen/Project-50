import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'

const NAV_LINKS = [
  { to: '/',            label: 'Dashboard' },
  { to: '/today',       label: 'Today'     },
  { to: '/milestones',  label: 'Milestones'},
  { to: '/journal',     label: 'Journal'   },
  { to: '/stats',       label: 'Stats'     },
]

export function Navbar() {
  const { pathname } = useLocation()
  const { signOut } = useAuth()

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(12px)',
        backgroundColor: 'rgba(10,10,10,0.85)',
      }}
    >
      <div
        style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: '0 1.5rem',
          height: '3.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none' }}>
          <span style={{ fontWeight: 900, fontSize: '1.1rem', letterSpacing: '-0.02em', color: '#f0e040' }}>
            PROJECT 50
          </span>
        </Link>

        {/* Links */}
        <div style={{ display: 'flex', gap: '0.25rem' }}>
          {NAV_LINKS.map(({ to, label }) => {
            const active = pathname === to
            return (
              <Link
                key={to}
                to={to}
                style={{
                  position: 'relative',
                  padding: '0.375rem 0.875rem',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  fontWeight: active ? 600 : 400,
                  color: active ? '#ffffff' : 'rgba(255,255,255,0.55)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  backgroundColor: active ? 'rgba(255,255,255,0.08)' : 'transparent',
                }}
              >
                {label}
              </Link>
            )
          })}
        </div>

        {/* Sign out */}
        <button
          onClick={signOut}
          style={{
            fontSize: '0.8rem',
            color: 'rgba(255,255,255,0.4)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '0.375rem 0.5rem',
            borderRadius: '0.375rem',
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.8)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
        >
          Sign out
        </button>
      </div>
    </motion.nav>
  )
}
