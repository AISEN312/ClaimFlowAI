import { AppProvider, useApp } from './context/AppContext'
import './styles/App.css'
import { Shield } from 'lucide-react'
import LandingPage from './pages/LandingPage'
import PolicyholderFNOL from './pages/PolicyholderFNOL'
import AdjusterDashboard from './pages/AdjusterDashboard'

function MainLayout() {
  const { userRole, setUserRole } = useApp();

  return (
    <div className="app-layout">
      <header className="header">
        <div className="container header-content">
          <div className="logo" onClick={() => setUserRole('landing')} style={{ cursor: 'pointer' }}>
            <Shield size={24} />
            <span>ClaimFlow AI</span>
          </div>
          <nav>
            {userRole !== 'landing' && (
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', background: '#f1f5f9', padding: '0.25rem 0.75rem', borderRadius: '999px' }}>
                {userRole === 'policyholder' ? 'Policyholder View' : 'Adjuster View'}
              </span>
            )}
          </nav>
        </div>
      </header>
      <main className="main-content">
        {userRole === 'landing' && <LandingPage />}
        {userRole === 'policyholder' && <PolicyholderFNOL />}
        {userRole === 'adjuster' && <AdjusterDashboard />}
      </main>
    </div>
  )
}

function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  )
}

export default App

