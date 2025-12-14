import React, { useState, useRef, useEffect } from 'react'

export default function Chat({ clientId }) {
  const getGreeting = () => {
    if (clientId && clientId !== 'guest') {
      return `Hello! I'm your ${clientId} assistant. I'm here to help you find information from the knowledge base. What would you like to know?`
    }
    return `Hello! I'm your Nex AI Assistant. I'm here to help you find information from the knowledge base. What would you like to know?`
  }

  const [messages, setMessages] = useState([
    { 
      id: 1, 
      type: 'bot', 
      text: getGreeting(),
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  function handleSendMessage() {
    if (!input.trim()) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: input,
      timestamp: new Date()
    }

    const userInput = input
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        text: `Based on the knowledge base, here's what I found regarding "${userInput}". This is a demo response - in production, this would be connected to your LLM API and context from your documents.`,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
      setLoading(false)
    }, 1000)
  }

  function handleKeyPress(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg)',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <header style={{
        background: 'linear-gradient(135deg, var(--card) 0%, rgba(59, 130, 246, 0.05) 100%)',
        borderBottom: '1px solid var(--border)',
        padding: 'clamp(12px, 3vw, 20px)',
        boxShadow: 'var(--shadow)',
        position: 'sticky',
        top: 0,
        zIndex: 10,
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 clamp(8px, 2vw, 16px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'clamp(12px, 3vw, 16px)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(12px, 2vw, 16px)', minWidth: 0 }}>
              <div style={{
                width: 'clamp(40px, 10vw, 48px)',
                height: 'clamp(40px, 10vw, 48px)',
                background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)',
                borderRadius: 'var(--radius-lg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 'clamp(18px, 4vw, 24px)',
                color: 'white',
                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
                flexShrink: 0
              }}>
                💬
              </div>
              <div style={{ minWidth: 0 }}>
                <h1 style={{ margin: 0, fontSize: 'clamp(1rem, 4vw, 1.3rem)', fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.01em', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {clientId && clientId !== 'guest' ? `${clientId} Assistant` : 'Nex AI Assistant'}
                </h1>
                <p style={{ margin: '4px 0 0', fontSize: 'clamp(0.75rem, 2vw, 0.85rem)', color: 'var(--muted-foreground)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {clientId && clientId !== 'guest' ? (
                    <>Client <code style={{fontSize: '0.75rem', background: 'var(--bg-secondary)', padding: '2px 6px', borderRadius: '4px'}}>{clientId}</code></> 
                  ) : (
                    'Public Chat'
                  )}
                </p>
              </div>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(6px, 2vw, 10px)',
              background: 'var(--bg-secondary)',
              padding: 'clamp(6px, 1vw, 8px) clamp(10px, 2vw, 14px)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border)',
              fontSize: 'clamp(0.75rem, 2vw, 0.85rem)'
            }}>
              <div style={{
                width: 8,
                height: 8,
                background: 'var(--success)',
                borderRadius: '50%',
                animation: 'pulse 2s infinite',
                boxShadow: '0 0 8px var(--success)'
              }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--success)' }}>Active</span>
            </div>
          </div>
        </div>
      </header>

      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '32px 20px',
        display: 'flex',
        flexDirection: 'column',
        maxWidth: 900,
        margin: '0 auto',
        width: '100%'
      }}>
        {messages.map((msg, idx) => (
          <div
            key={msg.id}
            style={{
              display: 'flex',
              justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start',
              marginBottom: 'clamp(16px, 3vw, 24px)',
              animation: 'slideIn 0.3s ease-out',
              paddingX: 'clamp(8px, 2vw, 16px)'
            }}
          >
            <div style={{ display: 'flex', gap: 'clamp(8px, 2vw, 12px)', maxWidth: '90%', alignItems: 'flex-end' }}>
              {msg.type === 'bot' && (
                <div style={{
                  width: 'clamp(32px, 8vw, 40px)',
                  height: 'clamp(32px, 8vw, 40px)',
                  background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: 'clamp(16px, 4vw, 20px)',
                  flexShrink: 0,
                  boxShadow: '0 4px 8px rgba(59, 130, 246, 0.2)'
                }}>
                  🤖
                </div>
              )}
              <div style={{
                padding: 'clamp(10px, 2vw, 14px) clamp(12px, 3vw, 18px)',
                borderRadius: 'var(--radius-lg)',
                background: msg.type === 'user' ? 'linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)' : 'var(--card)',
                color: msg.type === 'user' ? 'white' : 'var(--text)',
                border: msg.type === 'bot' ? '1px solid var(--border)' : 'none',
                boxShadow: msg.type === 'user' ? '0 4px 12px rgba(59, 130, 246, 0.3)' : 'var(--shadow)',
                fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
                lineHeight: 1.6,
                wordWrap: 'break-word'
              }}>
                <p style={{ margin: 0, marginBottom: 6, fontWeight: msg.type === 'user' ? 500 : 400 }}>
                  {msg.text}
                </p>
                <span style={{
                  fontSize: 'clamp(0.7rem, 1.5vw, 0.75rem)',
                  color: msg.type === 'user' ? 'rgba(255,255,255,0.75)' : 'var(--muted-foreground)',
                  display: 'block',
                  marginTop: 6,
                  fontWeight: 400
                }}>
                  {msg.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              {msg.type === 'user' && (
                <div style={{
                  width: 'clamp(32px, 8vw, 40px)',
                  height: 'clamp(32px, 8vw, 40px)',
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text)',
                  fontSize: 'clamp(16px, 4vw, 20px)',
                  flexShrink: 0,
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  👤
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
            <div style={{
              width: 40,
              height: 40,
              background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)',
              borderRadius: 'var(--radius-lg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '20px',
              boxShadow: '0 4px 8px rgba(59, 130, 246, 0.2)'
            }}>
              🤖
            </div>
            <div style={{
              padding: '14px 18px',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--card)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow)',
              display: 'flex',
              alignItems: 'center',
              gap: 10
            }}>
              <div style={{
                display: 'flex',
                gap: 5
              }}>
                {[0, 1, 2].map(i => (
                  <div
                    key={i}
                    style={{
                      width: 7,
                      height: 7,
                      background: 'var(--accent)',
                      borderRadius: '50%',
                      animation: `bounce 1.4s infinite`,
                      animationDelay: `${i * 0.2}s`
                    }}
                  />
                ))}
              </div>
              <span style={{ fontSize: '0.85rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>
                Thinking...
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div style={{
        background: 'linear-gradient(to bottom, transparent, var(--bg))',
        borderTop: '1px solid var(--border)',
        padding: 'clamp(12px, 3vw, 20px)',
        boxShadow: 'var(--shadow-xl)',
        position: 'sticky',
        bottom: 0,
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 clamp(8px, 2vw, 16px)' }}>
          <div style={{ display: 'flex', gap: 'clamp(8px, 2vw, 12px)', alignItems: 'center' }}>
            <div style={{
              flex: 1,
              position: 'relative',
              minWidth: 0
            }}>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                disabled={loading}
                style={{
                  width: '100%',
                  padding: 'clamp(10px, 2vw, 12px) clamp(12px, 2vw, 16px)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border)',
                  background: 'var(--card)',
                  color: 'var(--text)',
                  fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
                  fontFamily: 'inherit',
                  outline: 'none',
                  transition: 'var(--transition)',
                  resize: 'none',
                  minHeight: 'clamp(40px, 10vw, 48px)',
                  maxHeight: 120,
                  boxShadow: 'var(--shadow-sm)'
                }}
                onFocus={e => {
                  e.target.style.borderColor = 'var(--accent)'
                  e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)'
                }}
                onBlur={e => {
                  e.target.style.borderColor = 'var(--border)'
                  e.target.style.boxShadow = 'var(--shadow-sm)'
                }}
                rows={1}
              />
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!input.trim() || loading}
              style={{
                padding: '0',
                background: input.trim() && !loading ? 'linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)' : 'var(--muted)',
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius-lg)',
                fontWeight: 700,
                cursor: input.trim() && !loading ? 'pointer' : 'not-allowed',
                opacity: input.trim() && !loading ? 1 : 0.4,
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 0,
                boxShadow: input.trim() && !loading ? '0 4px 12px rgba(59, 130, 246, 0.3)' : 'none',
                width: 'clamp(40px, 10vw, 48px)',
                height: 'clamp(40px, 10vw, 48px)',
                flexShrink: 0
              }}
            >
              {loading ? '⏳' : '➤'}
            </button>
          </div>
          <p style={{
            margin: '12px 0 0',
            fontSize: '0.75rem',
            color: 'var(--muted-foreground)',
            textAlign: 'center',
            fontWeight: 500
          }}>
            Press <kbd style={{background: 'var(--bg-secondary)', padding: '2px 6px', borderRadius: '4px', border: '1px solid var(--border)'}}>Enter</kbd> to send
          </p>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-6px); }
        }
        
        @media (prefers-color-scheme: dark) {
          ::-webkit-scrollbar {
            width: 8px;
          }
          ::-webkit-scrollbar-track {
            background: var(--bg);
          }
          ::-webkit-scrollbar-thumb {
            background: var(--border);
            border-radius: 4px;
          }
          ::-webkit-scrollbar-thumb:hover {
            background: var(--border-hover);
          }
        }
      `}</style>
    </div>
  )
}
