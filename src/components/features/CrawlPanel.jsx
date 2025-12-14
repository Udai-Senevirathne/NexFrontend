import React, { useState } from 'react'
import { FiGlobe, FiRefreshCw, FiCheck } from 'react-icons/fi'

export default function CrawlPanel({ clientId }) {
    const [seed, setSeed] = useState('')
    const [concurrency, setConcurrency] = useState(2)
    const [maxPages, setMaxPages] = useState(50)
    const [crawling, setCrawling] = useState(false)
    const [crawlJobs, setCrawlJobs] = useState([
        { id: 1, url: 'https://docs.example.com', status: 'completed', pages: 47, date: '2024-12-10' },
        { id: 2, url: 'https://blog.example.com', status: 'completed', pages: 23, date: '2024-12-08' }
    ])

    function startCrawl() {
        if (!seed) return alert('Please enter a URL')
        if (!seed.startsWith('http')) return alert('URL must start with http:// or https://')

        setCrawling(true)
        setTimeout(() => {
            setCrawlJobs([{
                id: Date.now(),
                url: seed,
                status: 'completed',
                pages: Math.floor(Math.random() * maxPages) + 1,
                date: new Date().toISOString().split('T')[0]
            }, ...crawlJobs])
            setCrawling(false)
            setSeed('')
        }, 3000)
    }

    return (
        <div style={{
            background: 'var(--card)',
            borderRadius: 'var(--radius-lg)',
            padding: '24px',
            boxShadow: 'var(--shadow)',
            border: '1px solid var(--border)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <div style={{
                    width: 48,
                    height: 48,
                    background: 'linear-gradient(135deg, var(--success) 0%, #047857 100%)',
                    borderRadius: 'var(--radius-lg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    color: 'white'
                }}>
                    <FiGlobe size={24} color="white" />
                </div>
                <div>
                    <h3 style={{ marginBottom: 4, fontSize: '1.1rem', color: 'var(--text)', margin: 0 }}>Website Crawler</h3>
                    <p style={{ fontSize: '0.875rem', margin: '4px 0 0', color: 'var(--muted-foreground)' }}>Index website content automatically</p>
                </div>
            </div>

            <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, fontSize: '0.875rem', color: 'var(--text)' }}>
                    Website URL
                </label>
                <input
                    value={seed}
                    onChange={e => setSeed(e.target.value)}
                    placeholder="https://docs.yoursite.com"
                    disabled={crawling}
                    style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: 'var(--radius)',
                        border: '1px solid var(--border)',
                        fontSize: '0.95rem',
                        outline: 'none',
                        background: 'var(--card)',
                        color: 'var(--text)',
                        transition: 'var(--transition)'
                    }}
                    onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
            </div>

            <div className="row" style={{ marginBottom: 24, display: 'flex', gap: 16 }}>
                <div className="col" style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, fontSize: '0.875rem', color: 'var(--text)' }}>
                        Concurrency
                    </label>
                    <input
                        type="number"
                        value={concurrency}
                        onChange={e => setConcurrency(e.target.value)}
                        min="1"
                        max="10"
                        disabled={crawling}
                        style={{
                            width: '100%',
                            padding: '10px 12px',
                            borderRadius: 'var(--radius)',
                            border: '1px solid var(--border)',
                            fontSize: '0.95rem',
                            outline: 'none',
                            background: 'var(--card)',
                            color: 'var(--text)',
                            transition: 'var(--transition)'
                        }}
                        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                        onBlur={e => e.target.style.borderColor = 'var(--border)'}
                    />
                </div>
                <div className="col" style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, fontSize: '0.875rem', color: 'var(--text)' }}>
                        Max Pages
                    </label>
                    <input
                        type="number"
                        value={maxPages}
                        onChange={e => setMaxPages(e.target.value)}
                        min="1"
                        max="1000"
                        disabled={crawling}
                        style={{
                            width: '100%',
                            padding: '10px 12px',
                            borderRadius: 'var(--radius)',
                            border: '1px solid var(--border)',
                            fontSize: '0.95rem',
                            outline: 'none',
                            background: 'var(--card)',
                            color: 'var(--text)',
                            transition: 'var(--transition)'
                        }}
                        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                        onBlur={e => e.target.style.borderColor = 'var(--border)'}
                    />
                </div>
            </div>

            <button
                onClick={startCrawl}
                disabled={crawling}
                style={{
                    width: '100%',
                    marginBottom: 24,
                    padding: '12px',
                    background: 'var(--success)',
                    color: 'white',
                    border: 'none',
                    borderRadius: 'var(--radius)',
                    fontWeight: 600,
                    cursor: crawling ? 'not-allowed' : 'pointer',
                    opacity: crawling ? 0.7 : 1,
                    transition: 'var(--transition)'
                }}
            >
                {crawling ? <><FiRefreshCw size={16} style={{ marginRight: 6 }} />Crawling...</> : <><FiRefreshCw size={16} style={{ marginRight: 6 }} />Start Crawl</>}
            </button>

            {crawling && (
                <div style={{
                    background: 'var(--bg-secondary)',
                    padding: 16,
                    borderRadius: 'var(--radius)',
                    marginBottom: 24,
                    fontSize: '0.875rem',
                    color: 'var(--success)',
                    border: '1px solid var(--success)',
                    opacity: 0.7
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div className="spinner" style={{
                            width: 16,
                            height: 16,
                            border: '2px solid var(--success)',
                            borderTopColor: 'transparent',
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite'
                        }}></div>
                        <span>Discovering and indexing pages...</span>
                    </div>
                </div>
            )}

            <div>
                <h4 style={{ fontSize: '0.875rem', marginBottom: 16, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Recent Crawls</h4>
                {crawlJobs.map(j => (
                    <div key={j.id} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: 16,
                        background: 'var(--bg-secondary)',
                        borderRadius: 'var(--radius)',
                        marginBottom: 12,
                        border: '1px solid var(--border)'
                    }}>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 500, fontSize: '0.95rem', color: 'var(--text)', marginBottom: 4 }}>{j.url}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>{j.pages} pages • {j.date}</div>
                        </div>
                        <span style={{
                            background: 'var(--success)',
                            color: 'white',
                            padding: '4px 8px',
                            borderRadius: '999px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            opacity: 0.8,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 4
                        }}><FiCheck size={14} /> Completed</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
