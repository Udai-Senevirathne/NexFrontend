import { useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './hooks'
import { ProtectedRoute, ClientAdminLayout } from './components/layout'

// Pages
import Landing from './pages/Landing'
import Chat from './pages/Chat'
import SuperAdminLogin from './pages/SuperAdminLogin'
import ClientAdminLogin from './pages/ClientAdminLogin'
import SuperAdminDashboard from './pages/SuperAdminDashboard'
import ClientAdminDashboard from './pages/ClientAdminDashboard'

// Chat page wrapper to extract client_id from URL
function ChatPage() {
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const clientId = searchParams.get('client_id') || 'guest'

  return <Chat clientId={clientId} />
}

// Super Admin page wrapper
function SuperAdminPage() {
  return <SuperAdminDashboard />
}

// Client Admin page wrapper with layout
function ClientAdminPage() {
  return (
    <ClientAdminLayout>
      <ClientAdminDashboard />
    </ClientAdminLayout>
  )
}

// Main app routes with auth redirect logic
function AppRoutes() {
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, userType, isLoading } = useAuth()

  // Check if user is already logged in on initial load
  useEffect(() => {
    if (isLoading) return

    // Only redirect from landing page if logged in
    if (isAuthenticated && location.pathname === '/') {
      if (userType === 'super-admin') {
        navigate('/admin/super')
      } else if (userType === 'client-admin') {
        navigate('/admin/client')
      }
    }
  }, [isAuthenticated, userType, isLoading, location.pathname])

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login/super" element={<SuperAdminLogin />} />
      <Route path="/login/client" element={<ClientAdminLogin />} />
      <Route path="/chat" element={<ChatPage />} />
      <Route
        path="/admin/super"
        element={
          <ProtectedRoute requiredUserType="super-admin">
            <SuperAdminPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/client"
        element={
          <ProtectedRoute requiredUserType="client-admin">
            <ClientAdminPage />
          </ProtectedRoute>
        }
      />
      {/* Fallback route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}
