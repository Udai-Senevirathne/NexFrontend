import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks'

function fakeApi(payload) {
  return new Promise((res, rej) => setTimeout(() => {
    if (!payload.email || !payload.password) {
      rej({ message: 'Email and password are required' })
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
    res({ token: 'fake-jwt-token-super-admin', client_id: null })
  }, 600))
}

export default function SuperAdminLogin() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fakeApi({ email, password })
      // Use the auth context login function which updates state and navigates
      login(res.token, res.client_id, 'super-admin')
    } catch (err) {
      setError(err.message || 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{
        width: '100%',
        maxWidth: 480,
        background: 'var(--card)',
        borderRadius: 'var(--radius-lg)',
        padding: '40px',
        boxShadow: 'var(--shadow-xl)',
        border: '1px solid var(--border)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 64,
            height: 64,
            background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)',
            borderRadius: '50%',
            margin: '0 auto 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '32px',
            boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.2)',
            color: 'white'
          }}>
            ⚙️
          </div>
          <h2 style={{ marginBottom: 8, fontSize: '1.5rem', color: 'var(--text)', fontWeight: 600 }}>{mode === 'login' ? 'Super Admin Login' : 'Create Super Admin Account'}</h2>
          <p style={{ color: 'var(--muted-foreground)', margin: 0, fontSize: '0.95rem' }}>{mode === 'login' ? 'Access the super admin dashboard' : 'Create a new super admin account'}</p>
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
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, fontSize: '0.875rem', color: 'var(--text)' }}>Email</label>
            <input
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              disabled={loading}
              required
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: 'var(--radius)',
                border: '2px solid var(--border)',
                fontSize: '1rem',
                outline: 'none',
                transition: 'var(--transition)',
                background: 'var(--card)',
                color: 'var(--text)'
              }}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, fontSize: '0.875rem', color: 'var(--text)' }}>Password</label>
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
                padding: '12px 16px',
                borderRadius: 'var(--radius)',
                border: '2px solid var(--border)',
                fontSize: '1rem',
                outline: 'none',
                transition: 'var(--transition)',
                background: 'var(--card)',
                color: 'var(--text)'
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
              marginBottom: 16,
              padding: '14px',
              background: `linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)`,
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius)',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
              boxShadow: 'var(--shadow)',
              transition: 'var(--transition)'
            }}
          >
            {loading ? (mode === 'login' ? 'Signing in...' : 'Creating account...') : (mode === 'login' ? 'Sign In' : 'Create Account')}
          </button>

          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <button
              type="button"
              onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError('') }}
              disabled={loading}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--accent)',
                cursor: 'pointer',
                fontSize: '0.875rem',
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
