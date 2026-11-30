
import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth, hasFirebaseConfig } from './firebase'
import Navbar from './components/Navbar'
import Auth from './components/Auth'
import Dashboard from './components/Dashboard'

// Home page: Handles login and registration display
function Home({ user, onAuthenticated }) {
  const [showAuth, setShowAuth] = useState(true)
  const [mode, setMode] = useState('register')

  // Opens the login form
  function openLogin() { setMode('login'); setShowAuth(true) }

  return (
    <div id="home" className="forest-bg relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b263b]/20 via-transparent to-[#0b263b]/40" />
      <Navbar onLogin={openLogin} user={user}/>

      {showAuth ? (
        <Auth key={mode} initialMode={mode} onClose={() => setShowAuth(false)} onAuthenticated={onAuthenticated}/>
      ) : (
        <div className="relative z-10 max-w-lg text-center text-white">
          <h1 className="text-4xl font-extrabold sm:text-5xl">Welcome to PinSpace</h1>
          <p className="mt-4 text-white/85">A secure place to begin your creative journey.</p>
          <button onClick={openLogin} className="mt-7 rounded-full bg-white px-7 py-3 text-sm font-bold text-slate-900 transition hover:bg-sky-100">Open Login</button>
        </div>
      )}

      <div className="pointer-events-none absolute bottom-4 left-0 right-0 text-center text-[10px] tracking-wide text-white/55">PINSPACE · SECURE AUTHENTICATION PORTAL</div>
    </div>
  )
}

// Protects the dashboard from unauthorized access
function ProtectedDashboard({ user, onLogout }) {
  if (!user) return <Navigate to="/" replace />
  return <div className="forest-bg min-h-screen"><Navbar user={user}/><Dashboard user={user} onLogout={onLogout}/></div>
}

// Main App component
export default function App() {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(true)
  const navigate = useNavigate()

  // Checks the user's Firebase authentication session
  useEffect(() => {
    if (!hasFirebaseConfig || !auth) { setChecking(false); return }

    const unsubscribe = onAuthStateChanged(auth, currentUser => {
      setUser(currentUser)
      setChecking(false)

      if (currentUser) navigate('/dashboard', { replace: true })
    })

    return unsubscribe
  }, [navigate])

  // Runs after successful login or registration
  function handleAuthenticated(currentUser) {
    setUser(currentUser)
    navigate('/dashboard', { replace: true })
  }

  // Signs out the current user
  async function handleLogout() {
    if (auth) await signOut(auth)
    setUser(null)
    navigate('/', { replace: true })
  }
  // Shows a loading screen while checking the session
  if (checking) return <div className="forest-bg flex min-h-screen items-center justify-center text-white">Checking your session...</div>

  // Defines application routes
  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard" replace/> : <Home user={user} onAuthenticated={handleAuthenticated}/>} />
      <Route path="/dashboard" element={<ProtectedDashboard user={user} onLogout={handleLogout}/>} />
      <Route path="*" element={<Navigate to={user ? '/dashboard' : '/'} replace/>}/>
    </Routes>
  )
}
