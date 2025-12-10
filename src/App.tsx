import { Route, Routes } from 'react-router-dom'
import './App.css'
import { Home } from './pages/Home/Home'
import { Login } from './pages/Login/Login'
import { Register } from './pages/Register/Register'
import { Dashboard } from './pages/Dashboard/Dashboard'
import { Profile } from './pages/Profile/Profile'
import { ProtectedRoute, GuestRoute } from './components/common/ProtectedRoute'
import { NotFound } from './pages/NotFound/NotFound'
import { TermsOfService } from './pages/Legal/TermsOfService'
import { PrivacyPolicy } from './pages/Legal/PrivacyPolicy'

function App() {
  return (
    <>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />

        {/* Guest only routes (redirect if logged in) */}
        <Route path="/login" element={
          <GuestRoute>
            <Login />
          </GuestRoute>
        } />
        <Route path="/register" element={
          <GuestRoute>
            <Register />
          </GuestRoute>
        } />

        {/* Protected routes (require auth) */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />

        {/* Not found route - must be last */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
