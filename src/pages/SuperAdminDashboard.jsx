import React, { useState } from 'react'
import { StatCard } from '../components/ui'
import { useAuth } from '../hooks'

const sampleUsers = [
  { id: 1, name: 'Alice Johnson', role: 'client', email: 'alice@example.com', usage: 1245, client_id: 'client_001', joined: '2024-01-15' },
  { id: 2, name: 'Bob Smith', role: 'client', email: 'bob@example.com', usage: 875, client_id: 'client_002', joined: '2024-02-20' },
  { id: 3, name: 'Carol Davis', role: 'admin', email: 'carol@example.com', usage: 0, client_id: null, joined: '2024-01-10' },
  { id: 4, name: 'David Wilson', role: 'client', email: 'david@example.com', usage: 432, client_id: 'client_003', joined: '2024-03-05' }
]

const sampleClients = [
  { client_id: 'client_001', name: 'Acme Corporation', email: 'contact@acme.com', status: 'active', plan: 'Enterprise', users: 24, apiCalls: 15234 },
  { client_id: 'client_002', name: 'Beta LLC', email: 'admin@beta.com', status: 'active', plan: 'Pro', users: 8, apiCalls: 8967 },
  { client_id: 'client_003', name: 'Gamma Inc', email: 'support@gamma.com', status: 'banned', plan: 'Basic', users: 3, apiCalls: 432 }
]

export default function SuperAdminDashboard() {
  const { logout } = useAuth()
  const [clients, setClients] = useState(sampleClients)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeSection, setActiveSection] = useState('dashboard')
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({})

  function sendNotify(id) {
    alert(`📧 Notification sent to ${id}`)
    if (onNotify) onNotify()
  }

  function deleteClient(id) {
    if (!confirm(`Delete client ${id}?`)) return
    setClients(clients.filter(c => c.client_id !== id))
  }

  function startEdit(client) {
    setEditingId(client.client_id)
    setEditForm({ ...client })
  }

  function saveEdit() {
    setClients(clients.map(c => c.client_id === editingId ? editForm : c))
    setEditingId(null)
    setEditForm({})
  }

  function addNewClient() {
    const newId = `client_${Date.now()}`
    const newClient = {
      client_id: newId,
      name: 'New Client',
      email: 'contact@newclient.com',
      status: 'active',
      plan: 'Basic',
      users: 0,
      apiCalls: 0
    }
    setClients([...clients, newClient])
  }

  const filteredClients = clients.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.client_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'clients', label: 'Clients', icon: '👥' },
    { id: 'knowledge-base', label: 'Knowledge Base', icon: '📚' },
    { id: 'configuration', label: 'Configuration', icon: '⚙️' },
    { id: 'audit-logs', label: 'Audit Logs', icon: '🔍' },
    { id: 'billing', label: 'Billing', icon: '💳' },
    { id: 'system-health', label: 'System Health', icon: '🏥' }
  ]

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg)', width: '100%', flexDirection: window.innerWidth < 768 ? 'column' : 'row' }}>
      <aside style={{
        width: window.innerWidth < 768 ? '100%' : '280px',
        minWidth: window.innerWidth < 768 ? 'unset' : '280px',
        background: 'var(--card)',
        borderRight: window.innerWidth < 768 ? 'none' : '1px solid var(--border)',
        borderBottom: window.innerWidth < 768 ? '1px solid var(--border)' : 'none',
        padding: 'clamp(12px, 3vw, 24px) 0',
        boxShadow: 'var(--shadow-sm)',
        overflowY: 'auto',
        height: window.innerWidth < 768 ? 'auto' : '100vh',
        overflowX: 'auto'
      }}>
        <div style={{ padding: '0 clamp(12px, 3vw, 24px)', marginBottom: 'clamp(20px, 4vw, 32px)' }}>
          <h1 style={{ margin: 0, fontSize: 'clamp(1.2rem, 4vw, 1.5rem)', fontWeight: 700, color: 'var(--text)', display: 'flex', alignItems: 'center', gap: 8 }}>
            🚀 <span>Nex Admin</span>
          </h1>
          <p style={{ margin: '8px 0 0', fontSize: 'clamp(0.65rem, 1.5vw, 0.75rem)', color: 'var(--muted-foreground)', fontWeight: 500 }}>Super Admin Panel</p>
        </div>

        <nav style={{ display: 'flex', flexDirection: window.innerWidth < 768 ? 'row' : 'column', gap: 8, overflowX: window.innerWidth < 768 ? 'auto' : 'visible', paddingX: window.innerWidth < 768 ? 'clamp(8px, 2vw, 16px)' : 0 }}>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              style={{
                padding: 'clamp(10px, 2vw, 12px) clamp(12px, 2vw, 24px)',
                background: activeSection === item.id ? 'var(--bg-secondary)' : 'transparent',
                color: activeSection === item.id ? 'var(--accent)' : 'var(--text-secondary)',
                border: 'none',
                borderLeft: window.innerWidth < 768 ? 'none' : activeSection === item.id ? '3px solid var(--accent)' : 'none',
                borderBottom: window.innerWidth < 768 ? activeSection === item.id ? '3px solid var(--accent)' : 'none' : 'none',
                borderRadius: 0,
                cursor: 'pointer',
                fontWeight: activeSection === item.id ? 600 : 500,
                textAlign: 'left',
                transition: 'var(--transition)',
                fontSize: 'clamp(0.8rem, 2vw, 0.95rem)',
                display: 'flex',
                alignItems: 'center',
                gap: 'clamp(8px, 2vw, 12px)',
                whiteSpace: 'nowrap'
              }}
            >
              <span style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)' }}>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main style={{ flex: 1, padding: 'clamp(16px, 4vw, 32px)', overflowY: 'auto', height: window.innerWidth < 768 ? 'auto' : '100vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'clamp(20px, 4vw, 32px)', flexWrap: 'wrap', gap: 'clamp(12px, 2vw, 16px)' }}>
          <div>
            <h2 style={{ marginBottom: 'clamp(2px, 1vw, 4px)', color: 'var(--text)', fontSize: 'clamp(1.5rem, 5vw, 1.875rem)', fontWeight: 700 }}>
              {navItems.find(n => n.id === activeSection)?.label} {navItems.find(n => n.id === activeSection)?.icon}
            </h2>
            <p style={{ color: 'var(--muted-foreground)', margin: 0, fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>Manage and monitor platform operations</p>
          </div>
          <div style={{ display: 'flex', gap: 'clamp(6px, 1vw, 8px)', alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => alert('Refreshing data...')}
              style={{
                padding: 'clamp(8px, 2vw, 10px) clamp(14px, 2vw, 20px)',
                background: 'var(--card)',
                color: 'var(--accent)',
                border: '1px solid var(--accent)',
                borderRadius: 'var(--radius-lg)',
                cursor: 'pointer',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                transition: 'var(--transition)',
                fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                whiteSpace: 'nowrap'
              }}
            >
              🔄 <span style={{ display: window.innerWidth < 480 ? 'none' : 'inline' }}>Refresh</span>
            </button>
            <button
              onClick={logout}
              style={{
                padding: 'clamp(8px, 2vw, 10px) clamp(12px, 2vw, 16px)',
                background: 'var(--card)',
                color: 'var(--error)',
                border: '1px solid var(--error)',
                borderRadius: 'var(--radius-lg)',
                cursor: 'pointer',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                transition: 'var(--transition)',
                fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                whiteSpace: 'nowrap'
              }}
            >
              🚪 <span style={{ display: window.innerWidth < 480 ? 'none' : 'inline' }}>Logout</span>
            </button>
          </div>
        </div>

        {activeSection === 'dashboard' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24, marginBottom: 32 }}>
            <StatCard icon="📊" title="Total API Calls" value="24.6K" change="+12.5%" color="var(--accent)" />
            <StatCard icon="👥" title="Active Clients" value={clients.filter(c => c.status === 'active').length} change="+5" color="var(--success)" />
            <StatCard icon="🔧" title="System Health" value="98.7%" change="+0.2%" color="#06b6d4" />
            <StatCard icon="⚡" title="Avg Response" value="240ms" change="-15ms" color="var(--warning)" />
          </div>
        )}

        {activeSection === 'analytics' && (
          <div style={{ background: 'var(--card)', borderRadius: 'var(--radius-lg)', padding: '32px', border: '1px solid var(--border)', textAlign: 'center', color: 'var(--muted-foreground)' }}>
            <p style={{ fontSize: '1.1rem', margin: 0 }}>📈 Advanced analytics and usage reports coming soon</p>
          </div>
        )}

        {activeSection === 'knowledge-base' && (
          <div style={{ background: 'var(--card)', borderRadius: 'var(--radius-lg)', padding: '32px', border: '1px solid var(--border)', textAlign: 'center', color: 'var(--muted-foreground)' }}>
            <p style={{ fontSize: '1.1rem', margin: 0 }}>📚 Knowledge base monitoring and indexing status coming soon</p>
          </div>
        )}

        {activeSection === 'configuration' && (
          <div style={{ background: 'var(--card)', borderRadius: 'var(--radius-lg)', padding: '32px', border: '1px solid var(--border)', textAlign: 'center', color: 'var(--muted-foreground)' }}>
            <p style={{ fontSize: '1.1rem', margin: 0 }}>⚙️ Global configuration settings coming soon</p>
          </div>
        )}

        {activeSection === 'audit-logs' && (
          <div style={{ background: 'var(--card)', borderRadius: 'var(--radius-lg)', padding: '32px', border: '1px solid var(--border)', textAlign: 'center', color: 'var(--muted-foreground)' }}>
            <p style={{ fontSize: '1.1rem', margin: 0 }}>🔍 Audit logs and activity tracking coming soon</p>
          </div>
        )}

        {activeSection === 'billing' && (
          <div style={{ background: 'var(--card)', borderRadius: 'var(--radius-lg)', padding: '32px', border: '1px solid var(--border)', textAlign: 'center', color: 'var(--muted-foreground)' }}>
            <p style={{ fontSize: '1.1rem', margin: 0 }}>💳 Billing and revenue reports coming soon</p>
          </div>
        )}

        {activeSection === 'system-health' && (
          <div style={{ background: 'var(--card)', borderRadius: 'var(--radius-lg)', padding: '32px', border: '1px solid var(--border)', textAlign: 'center', color: 'var(--muted-foreground)' }}>
            <p style={{ fontSize: '1.1rem', margin: 0 }}>🏥 System health monitoring coming soon</p>
          </div>
        )}

        {activeSection === 'clients' && (
          <div style={{
            background: 'var(--card)',
            borderRadius: 'var(--radius-lg)',
            padding: '24px',
            boxShadow: 'var(--shadow)',
            border: '1px solid var(--border)',
            flex: 1,
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
              <input
                placeholder='Search clients...'
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{
                  padding: '10px 16px',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border)',
                  background: 'var(--bg-secondary)',
                  color: 'var(--text)',
                  flex: 1,
                  maxWidth: 300,
                  outline: 'none',
                  transition: 'var(--transition)'
                }}
              />
              <button
                onClick={addNewClient}
                style={{
                  padding: '10px 16px',
                  background: 'var(--accent)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 'var(--radius-lg)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  transition: 'var(--transition)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}
              >
                ➕ Add Client
              </button>
            </div>

            <div style={{ overflowX: 'auto', flex: 1 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <th style={{ textAlign: 'left', padding: '16px', color: 'var(--muted-foreground)', fontWeight: 500, fontSize: '0.875rem' }}>Client ID</th>
                    <th style={{ textAlign: 'left', padding: '16px', color: 'var(--muted-foreground)', fontWeight: 500, fontSize: '0.875rem' }}>Name</th>
                    <th style={{ textAlign: 'left', padding: '16px', color: 'var(--muted-foreground)', fontWeight: 500, fontSize: '0.875rem' }}>Email</th>
                    <th style={{ textAlign: 'left', padding: '16px', color: 'var(--muted-foreground)', fontWeight: 500, fontSize: '0.875rem' }}>Plan</th>
                    <th style={{ textAlign: 'left', padding: '16px', color: 'var(--muted-foreground)', fontWeight: 500, fontSize: '0.875rem' }}>Users</th>
                    <th style={{ textAlign: 'left', padding: '16px', color: 'var(--muted-foreground)', fontWeight: 500, fontSize: '0.875rem' }}>API Calls</th>
                    <th style={{ textAlign: 'left', padding: '16px', color: 'var(--muted-foreground)', fontWeight: 500, fontSize: '0.875rem' }}>Status</th>
                    <th style={{ textAlign: 'left', padding: '16px', color: 'var(--muted-foreground)', fontWeight: 500, fontSize: '0.875rem' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredClients.map(c => (
                    editingId === c.client_id ? (
                      <tr key={c.client_id} style={{ borderBottom: '1px solid var(--border)', backgroundColor: 'var(--bg-secondary)' }}>
                        <td style={{ padding: '16px' }}><code style={{ background: 'var(--bg-secondary)', padding: '4px 8px', borderRadius: 'var(--radius-sm)', fontSize: '0.875rem', color: 'var(--text)' }}>{c.client_id}</code></td>
                        <td style={{ padding: '16px' }}><input value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} style={{ padding: '6px 12px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--card)', color: 'var(--text)', width: '100%', outline: 'none', fontSize: '0.875rem' }} /></td>
                        <td style={{ padding: '16px' }}><input value={editForm.email} onChange={e => setEditForm({ ...editForm, email: e.target.value })} style={{ padding: '6px 12px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--card)', color: 'var(--text)', width: '100%', outline: 'none', fontSize: '0.875rem' }} /></td>
                        <td style={{ padding: '16px' }}>
                          <select value={editForm.plan} onChange={e => setEditForm({ ...editForm, plan: e.target.value })} style={{ padding: '6px 8px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--card)', color: 'var(--text)', outline: 'none', fontSize: '0.875rem' }}>
                            <option>Basic</option>
                            <option>Pro</option>
                            <option>Enterprise</option>
                          </select>
                        </td>
                        <td style={{ padding: '16px' }}><input type='number' value={editForm.users} onChange={e => setEditForm({ ...editForm, users: parseInt(e.target.value) || 0 })} style={{ padding: '6px 12px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--card)', color: 'var(--text)', width: '80px', outline: 'none', fontSize: '0.875rem' }} /></td>
                        <td style={{ padding: '16px' }}><input type='number' value={editForm.apiCalls} onChange={e => setEditForm({ ...editForm, apiCalls: parseInt(e.target.value) || 0 })} style={{ padding: '6px 12px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--card)', color: 'var(--text)', width: '100px', outline: 'none', fontSize: '0.875rem' }} /></td>
                        <td style={{ padding: '16px' }}>
                          <select value={editForm.status} onChange={e => setEditForm({ ...editForm, status: e.target.value })} style={{ padding: '6px 8px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--card)', color: 'var(--text)', outline: 'none', fontSize: '0.875rem' }}>
                            <option>active</option>
                            <option>banned</option>
                          </select>
                        </td>
                        <td style={{ padding: '16px' }}>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button onClick={saveEdit} style={{ padding: '6px 10px', background: 'var(--success)', color: 'white', border: 'none', borderRadius: 'var(--radius)', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600, transition: 'var(--transition)' }}>💾 Save</button>
                            <button onClick={() => setEditingId(null)} style={{ padding: '6px 10px', background: 'var(--border)', color: 'var(--text)', border: 'none', borderRadius: 'var(--radius)', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600, transition: 'var(--transition)' }}>❌ Cancel</button>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      <tr key={c.client_id} style={{ borderBottom: '1px solid var(--border)', transition: 'var(--transition)' }}>
                        <td style={{ padding: '16px' }}><code style={{ background: 'var(--bg-secondary)', padding: '4px 8px', borderRadius: 'var(--radius-sm)', fontSize: '0.875rem', color: 'var(--text)' }}>{c.client_id}</code></td>
                        <td style={{ padding: '16px', fontWeight: 500, color: 'var(--text)' }}>{c.name}</td>
                        <td style={{ padding: '16px', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{c.email}</td>
                        <td style={{ padding: '16px' }}><span style={{ background: 'var(--accent-light)', color: 'var(--accent)', padding: '4px 10px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 600 }}>{c.plan}</span></td>
                        <td style={{ padding: '16px', color: 'var(--text-secondary)' }}>{c.users}</td>
                        <td style={{ padding: '16px', color: 'var(--text-secondary)' }}>{c.apiCalls.toLocaleString()}</td>
                        <td style={{ padding: '16px' }}>
                          <span style={{
                            background: c.status === 'active' ? 'var(--success)' : 'var(--error)',
                            color: 'white',
                            padding: '4px 10px',
                            borderRadius: '999px',
                            fontSize: '0.75rem',
                            fontWeight: 600
                          }}>
                            {c.status}
                          </span>
                        </td>
                        <td style={{ padding: '16px' }}>
                          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                            <button
                              onClick={() => startEdit(c)}
                              style={{
                                padding: '6px 10px',
                                background: 'var(--card)',
                                border: '1px solid var(--accent)',
                                borderRadius: 'var(--radius)',
                                cursor: 'pointer',
                                fontSize: '0.75rem',
                                color: 'var(--accent)',
                                fontWeight: 600,
                                transition: 'var(--transition)'
                              }}
                            >
                              ✏️ Edit
                            </button>
                            <button
                              onClick={() => deleteClient(c.client_id)}
                              style={{
                                padding: '6px 10px',
                                background: 'var(--card)',
                                border: '1px solid var(--error)',
                                borderRadius: 'var(--radius)',
                                cursor: 'pointer',
                                fontSize: '0.75rem',
                                color: 'var(--error)',
                                fontWeight: 600,
                                transition: 'var(--transition)'
                              }}
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  ))}
                </tbody>
              </table>
            </div>

            {filteredClients.length === 0 && searchQuery && (
              <div style={{ textAlign: 'center', padding: 32 }}>
                <p style={{ color: 'var(--muted-foreground)' }}>No clients found matching "{searchQuery}"</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
