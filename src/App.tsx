import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { AuthProvider, useAuth } from './context/AuthContext'
import { Navbar } from './components/Nav/Navbar'
import { Login } from './pages/Login'
import { Dashboard } from './pages/Dashboard'
import { Today } from './pages/Today'
import { Milestones } from './pages/Milestones'
import { Journal } from './pages/Journal'
import { Stats } from './pages/Stats'

function ProtectedLayout() {
  const { session, loading } = useAuth()

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          backgroundColor: '#0a0a0a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'rgba(255,255,255,0.3)',
          fontSize: '0.875rem',
        }}
      >
        Loading…
      </div>
    )
  }

  if (!session) return <Navigate to="/login" replace />

  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/"           element={<Dashboard />} />
          <Route path="/today"      element={<Today />} />
          <Route path="/milestones" element={<Milestones />} />
          <Route path="/journal"    element={<Journal />} />
          <Route path="/stats"      element={<Stats />} />
          <Route path="*"           element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </>
  )
}

function AuthRoute() {
  const { session, loading } = useAuth()
  if (loading) return null
  if (session) return <Navigate to="/" replace />
  return <Login />
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<AuthRoute />} />
          <Route path="/*"     element={<ProtectedLayout />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
