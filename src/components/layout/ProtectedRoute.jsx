import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks'

export default function ProtectedRoute({ children, requiredUserType }) {
    const { isAuthenticated, userType, isLoading } = useAuth()

    // Show loading state while checking auth
    if (isLoading) {
        return (
            <div style={{
                minHeight: '100vh',
                background: 'var(--bg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text)'
            }}>
                Loading...
            </div>
        )
    }

    if (!isAuthenticated) {
        return <Navigate to="/" replace />
    }

    if (requiredUserType && userType !== requiredUserType) {
        return <Navigate to="/" replace />
    }

    return children
}
