import React, { useState } from 'react'
import { FiFolder, FiUpload, FiCheck } from 'react-icons/fi'

export default function UploadPanel({ clientId }) {
    const [file, setFile] = useState(null)
    const [uploading, setUploading] = useState(false)
    const [uploadProgress, setUploadProgress] = useState(0)
    const [uploads, setUploads] = useState([
        { id: 1, name: 'knowledge_base.pdf', status: 'completed', size: '2.4 MB', date: '2024-12-10' },
        { id: 2, name: 'faq_data.csv', status: 'completed', size: '1.1 MB', date: '2024-12-09' }
    ])

    async function handleUpload() {
        if (!file) return alert('Please select a file first')
        setUploading(true)
        setUploadProgress(0)

        const fd = new FormData()
        fd.append('file', file)
        fd.append('client_id', clientId || '')

        const interval = setInterval(() => {
            setUploadProgress(p => p >= 90 ? p : p + 10)
        }, 200)

        setTimeout(() => {
            clearInterval(interval)
            setUploadProgress(100)
            setUploads([{
                id: Date.now(),
                name: file.name,
                status: 'completed',
                size: (file.size / 1024 / 1024).toFixed(1) + ' MB',
                date: new Date().toISOString().split('T')[0]
            }, ...uploads])
            setUploading(false)
            setFile(null)
            setUploadProgress(0)
        }, 2500)
    }

    return (
        <div style={{
            background: 'var(--card)',
            borderRadius: 'var(--radius-lg)',
            padding: 'clamp(16px, 4vw, 24px)',
            boxShadow: 'var(--shadow)',
            border: '1px solid var(--border)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(8px, 2vw, 12px)', marginBottom: 'clamp(16px, 3vw, 24px)' }}>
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
                    flexShrink: 0
                }}>
                    <FiFolder size={24} color="white" />
                </div>
                <div>
                    <h3 style={{ marginBottom: 'clamp(2px, 1vw, 4px)', fontSize: 'clamp(0.95rem, 3vw, 1.1rem)', color: 'var(--text)', margin: 0 }}>Upload Documents</h3>
                    <p style={{ fontSize: 'clamp(0.75rem, 2vw, 0.875rem)', margin: 'clamp(2px, 1vw, 4px) 0 0', color: 'var(--muted-foreground)' }}>Train your AI with custom data</p>
                </div>
            </div>

            <div style={{
                background: 'var(--bg-secondary)',
                padding: 'clamp(20px, 4vw, 32px)',
                borderRadius: 'var(--radius-lg)',
                marginBottom: 'clamp(16px, 3vw, 24px)',
                border: '2px dashed var(--border)',
                transition: 'var(--transition)'
            }}>
                <input
                    type="file"
                    onChange={e => setFile(e.target.files[0])}
                    disabled={uploading}
                    id="file-input"
                    style={{ display: 'none' }}
                />
                <label
                    htmlFor="file-input"
                    style={{
                        display: 'block',
                        textAlign: 'center',
                        cursor: uploading ? 'not-allowed' : 'pointer',
                        opacity: uploading ? 0.6 : 1
                    }}
                >
                    <div style={{ fontSize: '48px', marginBottom: 16, display: 'flex', justifyContent: 'center' }}><FiUpload size={48} color="var(--accent)" /></div>
                    {file ? (
                        <div>
                            <strong style={{ color: 'var(--text)', fontSize: '1.1rem' }}>{file.name}</strong>
                            <p style={{ fontSize: '0.875rem', margin: '8px 0 0', color: 'var(--muted-foreground)' }}>
                                {(file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                        </div>
                    ) : (
                        <div>
                            <strong style={{ color: 'var(--text)', fontSize: '1.1rem' }}>Click to select file</strong>
                            <p style={{ fontSize: '0.875rem', margin: '8px 0 0', color: 'var(--muted-foreground)' }}>
                                PDF, DOCX, TXT, CSV up to 50MB
                            </p>
                        </div>
                    )}
                </label>
            </div>

            {uploading && (
                <div style={{ marginBottom: 24 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                        <span style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>Uploading...</span>
                        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--accent)' }}>{uploadProgress}%</span>
                    </div>
                    <div style={{
                        height: 8,
                        background: 'var(--border)',
                        borderRadius: 'var(--radius-sm)',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            height: '100%',
                            width: `${uploadProgress}%`,
                            background: 'linear-gradient(90deg, var(--accent) 0%, var(--accent-hover) 100%)',
                            transition: 'width 0.3s ease'
                        }} />
                    </div>
                </div>
            )}

            <button
                onClick={handleUpload}
                disabled={!file || uploading}
                style={{
                    width: '100%',
                    marginBottom: 24,
                    padding: '12px',
                    background: 'var(--accent)',
                    color: 'white',
                    border: 'none',
                    borderRadius: 'var(--radius)',
                    fontWeight: 600,
                    cursor: !file || uploading ? 'not-allowed' : 'pointer',
                    opacity: !file || uploading ? 0.7 : 1,
                    transition: 'var(--transition)'
                }}
            >
                {uploading ? 'Processing...' : <><FiUpload size={16} style={{ marginRight: 6 }} />Upload & Process</>}
            </button>

            <div>
                <h4 style={{ fontSize: '0.875rem', marginBottom: 16, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Recent Uploads</h4>
                {uploads.map(u => (
                    <div key={u.id} style={{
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
                            <div style={{ fontWeight: 500, fontSize: '0.95rem', color: 'var(--text)', marginBottom: 4 }}>{u.name}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>{u.size} • {u.date}</div>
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
