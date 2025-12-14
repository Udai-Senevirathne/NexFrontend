import { useAuth } from '../../hooks'

export default function ClientAdminLayout({ children }) {
    const { logout, clientId } = useAuth()

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg)', paddingBottom: 40 }}>
            <header style={{
                padding: '16px 32px',
                background: 'var(--card)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--border)',
                marginBottom: 32,
                boxShadow: 'var(--shadow-sm)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ fontSize: '24px' }}>🚀</div>
                    <div>
                        <h1 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600, color: 'var(--text)' }}>Nex Platform</h1>
                        <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>Client Admin Dashboard</p>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    {clientId && (
                        <span style={{
                            fontSize: '0.8rem',
                            color: 'var(--muted-foreground)',
                            background: 'var(--bg-secondary)',
                            padding: '6px 12px',
                            borderRadius: 'var(--radius)',
                            marginRight: 8
                        }}>
                            {clientId}
                        </span>
                    )}
                    <button
                        onClick={logout}
                        style={{
                            padding: '10px 16px',
                            background: 'var(--card)',
                            color: 'var(--error)',
                            border: '1px solid var(--error)',
                            borderRadius: 'var(--radius)',
                            cursor: 'pointer',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            transition: 'var(--transition)',
                            fontSize: '0.9rem'
                        }}
                    >
                        🚪 Logout
                    </button>
                </div>
            </header>

            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px' }}>
                {children}
            </div>
        </div>
    )
}
