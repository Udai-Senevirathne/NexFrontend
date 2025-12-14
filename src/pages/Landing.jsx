import React from 'react'
import { useNavigate } from 'react-router-dom'
import { FiSettings, FiUser, FiUploadCloud, FiGlobe, FiLock, FiBarChart2, FiStar } from 'react-icons/fi'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', padding: 'clamp(20px, 5vw, 40px)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(40px, 10vw, 60px)' }}>
          <h1 style={{
            fontSize: 'clamp(2rem, 6vw, 3.5rem)',
            fontWeight: 800,
            marginBottom: 'clamp(12px, 3vw, 20px)',
            color: 'var(--text)',
            letterSpacing: '-0.02em'
          }}>
            Nex RAG Platform
          </h1>
          <p style={{ fontSize: 'clamp(0.95rem, 3vw, 1.25rem)', color: 'var(--muted-foreground)', maxWidth: 700, margin: '0 auto', lineHeight: 1.6 }}>
            Retrieval-Augmented Generation platform for intelligent document management, semantic search, and knowledge-driven insights.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 'clamp(24px, 5vw, 48px)',
          width: '100%',
          alignItems: 'start'
        }}>
          {/* Left Column: Actions */}
          <div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', marginBottom: 'clamp(12px, 2vw, 16px)', fontWeight: 700, color: 'var(--text)' }}>Access Your Dashboard</h2>
            <p style={{ color: 'var(--muted-foreground)', marginBottom: 'clamp(20px, 5vw, 32px)', fontSize: 'clamp(0.95rem, 2vw, 1.1rem)' }}>
              Select your role to access personalized management tools and insights
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(16px, 3vw, 20px)' }}>
              <button
                onClick={() => navigate('/login/super')}
                className="card-hover"
                style={{
                  padding: 'clamp(16px, 4vw, 28px)',
                  background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)',
                  border: 'none',
                  borderRadius: 'var(--radius-lg)',
                  color: 'white',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'clamp(12px, 3vw, 24px)',
                  transition: 'var(--transition)',
                  boxShadow: 'var(--shadow)',
                  position: 'relative',
                  overflow: 'hidden',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ fontSize: 'clamp(24px, 6vw, 32px)', background: 'rgba(255,255,255,0.2)', padding: 'clamp(12px, 2vw, 16px)', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><FiSettings size={32} color="white" /></div>
                <div style={{ minWidth: 0 }}>
                  <h3 style={{ margin: '0 0 6px 0', fontSize: 'clamp(1.1rem, 3vw, 1.4rem)', fontWeight: 600, color: 'white' }}>Super Admin</h3>
                  <p style={{ margin: 0, opacity: 0.95, fontSize: 'clamp(0.85rem, 2vw, 1rem)', lineHeight: 1.4, color: 'rgba(255,255,255,0.9)' }}>Oversee platform operations, manage client accounts and permissions, monitor system health, and configure global settings.</p>
                </div>
              </button>

              <button
                onClick={() => navigate('/login/client')}
                className="card-hover"
                style={{
                  padding: 'clamp(16px, 4vw, 28px)',
                  background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
                  border: 'none',
                  borderRadius: 'var(--radius-lg)',
                  color: 'white',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'clamp(12px, 3vw, 24px)',
                  transition: 'var(--transition)',
                  boxShadow: 'var(--shadow)',
                  position: 'relative',
                  overflow: 'hidden',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ fontSize: 'clamp(24px, 6vw, 32px)', background: 'rgba(255,255,255,0.2)', padding: 'clamp(12px, 2vw, 16px)', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><FiUser size={32} color="white" /></div>
                <div style={{ minWidth: 0 }}>
                  <h3 style={{ margin: '0 0 6px 0', fontSize: 'clamp(1.1rem, 3vw, 1.4rem)', fontWeight: 600, color: 'white' }}>Client Admin</h3>
                  <p style={{ margin: 0, opacity: 0.95, fontSize: 'clamp(0.85rem, 2vw, 1rem)', lineHeight: 1.4, color: 'rgba(255,255,255,0.9)' }}>Upload and organize documents, manage knowledge base content, track usage metrics, and configure API credentials.</p>
                </div>
              </button>
            </div>

            <div style={{
              marginTop: 'clamp(20px, 5vw, 40px)',
              padding: 'clamp(16px, 5vw, 32px)',
              background: 'var(--card)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow)',
              backdropFilter: 'blur(10px)'
            }}>
              <h4 style={{ margin: '0 0 clamp(12px, 3vw, 20px) 0', fontSize: 'clamp(0.85rem, 2vw, 1.1rem)', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)', fontWeight: 600 }}>Key Capabilities</h4>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 'clamp(12px, 3vw, 16px)' }}>
                {[
                  { icon: <FiUploadCloud size={20} />, text: 'Document Upload & Management' },
                  { icon: <FiGlobe size={20} />, text: 'Website Content Crawling' },
                  { icon: <FiLock size={20} />, text: 'Secure API Access' },
                  { icon: <FiBarChart2 size={20} />, text: 'Usage Monitoring & Reports' }
                ].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.95rem', color: 'var(--text-secondary)', fontWeight: 500, transition: 'var(--transition)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', color: 'var(--accent)', flexShrink: 0 }}>{item.icon}</span>
                    <span style={{ display: 'flex', flexDirection: 'column' }}>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Platform Overview */}
          <div style={{ minHeight: 'clamp(400px, 60vw, 600px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{
              width: '100%',
              maxWidth: 520,
              padding: 'clamp(20px, 5vw, 32px)',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--card)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow)',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{ fontSize: 'clamp(32px, 8vw, 48px)', marginBottom: 'clamp(12px, 3vw, 16px)', display: 'flex', alignItems: 'center' }}><FiStar size={48} color="var(--accent)" /></div>
              <h3 style={{ marginTop: 0, fontSize: 'clamp(1.25rem, 4vw, 1.5rem)', marginBottom: 'clamp(12px, 3vw, 16px)', color: 'var(--text)', fontWeight: 600 }}>What You Can Do</h3>
              <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 'clamp(0.85rem, 2vw, 0.95rem)' }}>
                <li style={{ marginBottom: 'clamp(8px, 2vw, 12px)' }}>Manage and organize document libraries efficiently</li>
                <li style={{ marginBottom: 'clamp(8px, 2vw, 12px)' }}>Automate content indexing from websites and sources</li>
                <li style={{ marginBottom: 'clamp(8px, 2vw, 12px)' }}>Generate and manage secure API credentials</li>
                <li style={{ marginBottom: 'clamp(8px, 2vw, 12px)' }}>Track and analyze platform usage statistics</li>
                <li>Control access and permissions for team members</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
