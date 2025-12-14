import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks'

function fakeApi(payload) {
  return new Promise((res, rej) => setTimeout(() => {
    if (!payload.email || !payload.password) {
      rej({ message: 'Email and password are required' })
      return
    }
    if (!payload.clientId) {
      rej({ message: 'Company name is required' })
      return
    }
    if (payload.email.indexOf('@') === -1) {
      rej({ message: 'Invalid email format' })
      return
    }
    if (payload.password.length < 6) {
      rej({ message: 'Password must be at least 6 characters' })
      return
    }
    res({ token: 'fake-jwt-token-client-admin', client_id: payload.clientId })
  }, 600))
}

export default function ClientAdminLogin() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [clientId, setClientId] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fakeApi({ email, password, clientId })
      // Use the auth context login function which updates state and navigates
      login(res.token, res.client_id, 'client-admin')
    } catch (err) {
      setError(err.message || 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(16px, 4vw, 20px)' }}>
      <div style={{
        width: '100%',
        maxWidth: 480,
        background: 'var(--card)',
        borderRadius: 'var(--radius-lg)',
        padding: 'clamp(24px, 5vw, 40px)',
        boxShadow: 'var(--shadow-xl)',
        border: '1px solid var(--border)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(20px, 5vw, 32px)' }}>
          <div style={{
            width: 'clamp(56px, 12vw, 64px)',
            height: 'clamp(56px, 12vw, 64px)',
            background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
            borderRadius: '50%',
            margin: '0 auto clamp(12px, 2vw, 16px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 'clamp(24px, 6vw, 32px)',
            boxShadow: '0 4px 6px -1px rgba(6, 182, 212, 0.2)',
            color: 'white'
          }}>
            👤
          </div>
          <h2 style={{ marginBottom: 'clamp(6px, 1vw, 8px)', fontSize: 'clamp(1.25rem, 4vw, 1.5rem)', color: 'var(--text)', fontWeight: 600 }}>{mode === 'login' ? 'Client Admin Login' : 'Create Client Admin Account'}</h2>
          <p style={{ color: 'var(--muted-foreground)', margin: 0, fontSize: 'clamp(0.85rem, 2vw, 0.95rem)' }}>{mode === 'login' ? 'Access your client dashboard' : 'Create a new client admin account'}</p>
        </div>

        {error && (
          <div style={{
            background: 'var(--error)',
            color: 'white',
            padding: '12px 16px',
            borderRadius: 'var(--radius)',
            marginBottom: 24,
            border: `1px solid var(--error)`,
            fontSize: '0.875rem',
            opacity: 0.9
          }}>
            {error}
          </div>
        )}

        <form onSubmit={submit}>
          <div style={{ marginBottom: 'clamp(16px, 3vw, 20px)' }}>
            <label style={{ display: 'block', marginBottom: 'clamp(6px, 1vw, 8px)', fontWeight: 500, fontSize: 'clamp(0.8rem, 2vw, 0.875rem)', color: 'var(--text)' }}>Company Name</label>
            <input
              type="text"
              placeholder="Acme Corporation"
              value={clientId}
              onChange={e => setClientId(e.target.value)}
              disabled={loading}
              required
              style={{
                width: '100%',
                padding: 'clamp(10px, 2vw, 12px) clamp(12px, 2vw, 16px)',
                borderRadius: 'var(--radius)',
                border: '2px solid var(--border)',
                fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                outline: 'none',
                transition: 'var(--transition)',
                background: 'var(--card)',
                color: 'var(--text)',
                boxSizing: 'border-box'
              }}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            />
            <small style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.75rem)', display: 'block', marginTop: 'clamp(4px, 1vw, 6px)', color: 'var(--muted-foreground)' }}>
              Your company or organization name
            </small>
          </div>

          <div style={{ marginBottom: 'clamp(16px, 3vw, 20px)' }}>
            <label style={{ display: 'block', marginBottom: 'clamp(6px, 1vw, 8px)', fontWeight: 500, fontSize: 'clamp(0.8rem, 2vw, 0.875rem)', color: 'var(--text)' }}>Email</label>
            <input
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              disabled={loading}
              required
              style={{
                width: '100%',
                padding: 'clamp(10px, 2vw, 12px) clamp(12px, 2vw, 16px)',
                borderRadius: 'var(--radius)',
                border: '2px solid var(--border)',
                fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                outline: 'none',
                transition: 'var(--transition)',
                background: 'var(--card)',
                color: 'var(--text)',
                boxSizing: 'border-box'
              }}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            />
          </div>

          <div style={{ marginBottom: 'clamp(20px, 4vw, 24px)' }}>
            <label style={{ display: 'block', marginBottom: 'clamp(6px, 1vw, 8px)', fontWeight: 500, fontSize: 'clamp(0.8rem, 2vw, 0.875rem)', color: 'var(--text)' }}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              disabled={loading}
              required
              minLength={6}
              style={{
                width: '100%',
                padding: 'clamp(10px, 2vw, 12px) clamp(12px, 2vw, 16px)',
                borderRadius: 'var(--radius)',
                border: '2px solid var(--border)',
                fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                outline: 'none',
                transition: 'var(--transition)',
                background: 'var(--card)',
                color: 'var(--text)',
                boxSizing: 'border-box'
              }}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              marginBottom: 'clamp(12px, 2vw, 16px)',
              padding: 'clamp(12px, 2vw, 14px)',
              background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius)',
              fontSize: 'clamp(0.9rem, 2vw, 1rem)',
              fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
              boxShadow: 'var(--shadow)',
              transition: 'var(--transition)'
            }}
          >
            {loading ? (mode === 'login' ? 'Signing in...' : 'Creating account...') : (mode === 'login' ? 'Sign In' : 'Create Account')}
          </button>

          <div style={{ textAlign: 'center', marginBottom: 'clamp(16px, 3vw, 24px)' }}>
            <button
              type="button"
              onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError('') }}
              disabled={loading}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--accent)',
                cursor: 'pointer',
                fontSize: 'clamp(0.8rem, 2vw, 0.875rem)',
                fontWeight: 500,
                transition: 'var(--transition)'
              }}
            >
              {mode === 'login' ? 'Need an account? Sign up' : 'Already have an account? Sign in'}
            </button>
          </div>
        </form>

        <div style={{
          borderTop: '1px solid var(--border)',
          paddingTop: 24,
          textAlign: 'center'
        }}>
          <button
            type="button"
            onClick={() => navigate('/')}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--muted-foreground)',
              cursor: 'pointer',
              fontSize: '0.875rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              width: '100%',
              transition: 'var(--transition)'
            }}
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}
