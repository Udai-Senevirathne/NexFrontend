import React, { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [auth, setAuth] = useState({
        token: null,
        clientId: null,
        userType: null,
        isLoading: true
    })
    const navigate = useNavigate()

    // Load auth state from localStorage on mount
    useEffect(() => {
        const token = localStorage.getItem('nex_token')
        const clientId = localStorage.getItem('nex_client_id')
        const userType = localStorage.getItem('nex_user_type')

        setAuth({
            token,
            clientId,
            userType,
            isLoading: false
        })
    }, [])

    function login(token, clientId, userType) {
        localStorage.setItem('nex_token', token)
        if (clientId) localStorage.setItem('nex_client_id', clientId)
        localStorage.setItem('nex_user_type', userType)

        setAuth({
            token,
            clientId,
            userType,
            isLoading: false
        })

        // Navigate to appropriate dashboard
        if (userType === 'super-admin') {
            navigate('/admin/super')
        } else if (userType === 'client-admin') {
            navigate('/admin/client')
        }
    }

    function logout() {
        localStorage.removeItem('nex_token')
        localStorage.removeItem('nex_client_id')
        localStorage.removeItem('nex_user_type')

        setAuth({
            token: null,
            clientId: null,
            userType: null,
            isLoading: false
        })

        navigate('/')
    }

    const value = {
        ...auth,
        isAuthenticated: !!auth.token,
        login,
        logout
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

export default AuthContext
