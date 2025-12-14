import React, { useState } from 'react'
import { useAuth } from '../hooks'
import { UploadPanel, CrawlPanel, ApiKeyPanel } from '../components/features'

export default function ClientAdminDashboard() {
    const { clientId: authClientId } = useAuth()
    const [clientId, setClientId] = useState(authClientId || localStorage.getItem('nex_client_id') || '')
    const [tempClientId, setTempClientId] = useState(clientId)

    function saveClientId() {
        setClientId(tempClientId)
        localStorage.setItem('nex_client_id', tempClientId)
    }

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '0 clamp(12px, 2vw, 20px)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'clamp(16px, 3vw, 24px)', flexWrap: 'wrap', gap: 'clamp(12px, 2vw, 16px)' }}>
                <div>
                    <h2 style={{ marginBottom: 'clamp(2px, 1vw, 4px)', color: 'var(--text)', fontSize: 'clamp(1.5rem, 4vw, 1.875rem)' }}>Client Admin Dashboard</h2>
                    <p style={{ color: 'var(--muted-foreground)', fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>Manage your AI knowledge base and integrations</p>
                </div>
                <div style={{
                    padding: 'clamp(6px, 1vw, 8px) clamp(12px, 2vw, 16px)',
                    background: 'var(--accent-light)',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--accent)',
                    fontSize: 'clamp(0.75rem, 2vw, 0.875rem)',
                    color: 'var(--text)',
                    whiteSpace: 'nowrap'
                }}>
                    <strong>Client:</strong> <code>{clientId || 'Not set'}</code>
                </div>
            </div>

            <div style={{
                background: 'var(--card)',
                borderRadius: 'var(--radius-lg)',
                padding: 'clamp(16px, 4vw, 24px)',
                boxShadow: 'var(--shadow)',
                border: '1px solid var(--border)',
                marginBottom: 'clamp(16px, 3vw, 24px)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(8px, 2vw, 12px)', marginBottom: 'clamp(8px, 2vw, 12px)' }}>
                    <div style={{
                        width: 'clamp(28px, 6vw, 32px)',
                        height: 'clamp(28px, 6vw, 32px)',
                        background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 'clamp(14px, 3vw, 16px)',
                        flexShrink: 0
                    }}>
                        ⚙️
                    </div>
                    <h3 style={{ marginBottom: 0, color: 'var(--text)', fontSize: 'clamp(1rem, 3vw, 1.1rem)' }}>Configuration</h3>
                </div>
                <p style={{ marginBottom: 'clamp(8px, 2vw, 12px)', fontSize: 'clamp(0.75rem, 2vw, 0.875rem)', color: 'var(--muted-foreground)' }}>
                    Set your client ID to scope all operations. This ensures your data remains isolated.
                </p>
                <div style={{ display: 'flex', gap: 'clamp(6px, 1vw, 8px)', flexWrap: 'wrap' }}>
                    <input
                        value={tempClientId}
                        onChange={e => setTempClientId(e.target.value)}
                        placeholder="client_123"
                        style={{
                            flex: 1,
                            minWidth: 'clamp(150px, 50vw, 300px)',
                            padding: 'clamp(10px, 2vw, 12px) clamp(12px, 2vw, 16px)',
                            borderRadius: 'var(--radius)',
                            border: '1px solid var(--border)',
                            background: 'var(--card)',
                            color: 'var(--text)',
                            transition: 'var(--transition)',
                            outline: 'none',
                            fontSize: 'clamp(0.85rem, 2vw, 0.9rem)',
                            boxSizing: 'border-box'
                        }}
                        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                        onBlur={e => e.target.style.borderColor = 'var(--border)'}
                    />
                    <button
                        onClick={saveClientId}
                        disabled={tempClientId === clientId}
                        style={{
                            padding: 'clamp(10px, 2vw, 12px) clamp(16px, 2vw, 24px)',
                            background: tempClientId === clientId ? 'var(--muted)' : 'var(--accent)',
                            color: 'white',
                            border: 'none',
                            borderRadius: 'var(--radius)',
                            fontWeight: 600,
                            cursor: tempClientId === clientId ? 'not-allowed' : 'pointer',
                            opacity: tempClientId === clientId ? 0.6 : 1,
                            transition: 'var(--transition)',
                            fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        💾 Save
                    </button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(280px, 50vw, 500px), 1fr))', gap: 'clamp(16px, 3vw, 24px)', marginBottom: 'clamp(16px, 3vw, 24px)' }}>
                <UploadPanel clientId={clientId} />
                <CrawlPanel clientId={clientId} />
            </div>

            <ApiKeyPanel clientId={clientId} />
        </div>
    )
}
