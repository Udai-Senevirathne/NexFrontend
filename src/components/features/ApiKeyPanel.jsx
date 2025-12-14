import React, { useState, useEffect } from 'react'
import { FiEye, FiCopy, FiEdit2, FiTrash2, FiPlus, FiAlertTriangle, FiLink2, FiMessageSquare, FiSave, FiX, FiCheck } from 'react-icons/fi'

export default function ApiKeyPanel({ clientId }) {
    const [key, setKey] = useState('')
    const [tempKey, setTempKey] = useState('')
    const [showKey, setShowKey] = useState(false)
    const [copied, setCopied] = useState(false)
    const [chatLinkCopied, setChatLinkCopied] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const [saved, setSaved] = useState(false)

    useEffect(() => {
        const savedKey = localStorage.getItem(`nex_llm_key_${clientId}`) || ''
        setKey(savedKey)
        setTempKey(savedKey)
    }, [clientId])

    function saveKey() {
        if (!tempKey.trim()) return alert('Please enter a valid API key')
        setKey(tempKey)
        localStorage.setItem(`nex_llm_key_${clientId}`, tempKey)
        setIsEditing(false)
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    function clearKey() {
        if (!confirm('Are you sure? This will remove your LLM API key.')) return
        setKey('')
        setTempKey('')
        localStorage.removeItem(`nex_llm_key_${clientId}`)
    }

    function copyKey() {
        navigator.clipboard?.writeText(key)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    function getChatLink() {
        return `${window.location.protocol}//${window.location.host}/chat?client_id=${clientId || 'guest'}`
    }

    function copyChatLink() {
        navigator.clipboard?.writeText(getChatLink())
        setChatLinkCopied(true)
        setTimeout(() => setChatLinkCopied(false), 2000)
    }

    function openChatWindow() {
        const width = 500
        const height = 700
        const left = window.screenX + (window.outerWidth - width) / 2
        const top = window.screenY + (window.outerHeight - height) / 2
        window.open(getChatLink(), 'NexChat', `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`)
    }

    const displayKey = showKey ? key : (key.length <= 12 ? key : key.slice(0, 12) + '•'.repeat(key.length - 12))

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
                    background: 'linear-gradient(135deg, var(--warning) 0%, #d97706 100%)',
                    borderRadius: 'var(--radius-lg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    color: 'white'
                }}>
                    <FiSave size={24} color="white" />
                </div>
                <div>
                    <h3 style={{ marginBottom: 4, fontSize: '1.1rem', color: 'var(--text)', margin: 0 }}>API Key</h3>
                    <p style={{ fontSize: '0.875rem', margin: '4px 0 0', color: 'var(--muted-foreground)' }}>Use this to authenticate API requests</p>
                </div>
            </div>

            {!isEditing ? (
                <div style={{
                    background: 'var(--bg-secondary)',
                    padding: 20,
                    borderRadius: 'var(--radius-lg)',
                    marginBottom: 24,
                    border: '1px solid var(--border)'
                }}>
                    {key ? (
                        <>
                            <div style={{ marginBottom: 16 }}>
                                <label style={{ display: 'block', marginBottom: 8, fontSize: '0.875rem', fontWeight: 500, color: 'var(--text)' }}>
                                    LLM API Key
                                </label>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                    <code style={{
                                        flex: 1,
                                        background: 'var(--card)',
                                        padding: '12px 16px',
                                        borderRadius: 'var(--radius)',
                                        fontSize: '0.9rem',
                                        border: '1px solid var(--border)',
                                        fontFamily: 'Monaco, monospace',
                                        color: 'var(--text)',
                                        wordBreak: 'break-all'
                                    }}>
                                        {displayKey}
                                    </code>
                                    <button
                                        onClick={() => setShowKey(!showKey)}
                                        style={{
                                            padding: '12px',
                                            background: 'var(--card)',
                                            border: '1px solid var(--border)',
                                            borderRadius: 'var(--radius)',
                                            cursor: 'pointer',
                                            transition: 'var(--transition)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}
                                    >
                                        <FiEye size={20} color="var(--text)" />
                                    </button>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: 12 }}>
                                <button
                                    onClick={copyKey}
                                    style={{
                                        flex: 1,
                                        padding: '10px',
                                        background: copied ? 'var(--success)' : 'var(--card)',
                                        color: copied ? 'white' : 'var(--text)',
                                        border: `1px solid ${copied ? 'var(--success)' : 'var(--border)'}`,
                                        borderRadius: 'var(--radius)',
                                        cursor: 'pointer',
                                        fontWeight: 500,
                                        transition: 'var(--transition)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: 6
                                    }}
                                >
                                    {copied ? <><FiCheck size={16} /> Copied!</> : <><FiCopy size={16} /> Copy</>}
                                </button>
                                <button
                                    onClick={() => { setIsEditing(true); setTempKey(key) }}
                                    style={{
                                        flex: 1,
                                        padding: '10px',
                                        background: 'var(--card)',
                                        color: 'var(--text)',
                                        border: '1px solid var(--border)',
                                        borderRadius: 'var(--radius)',
                                        cursor: 'pointer',
                                        fontWeight: 500,
                                        transition: 'var(--transition)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: 6
                                    }}
                                >
                                    <FiEdit2 size={16} /> Update
                                </button>
                                <button
                                    onClick={clearKey}
                                    style={{
                                        flex: 1,
                                        padding: '10px',
                                        background: 'var(--card)',
                                        color: 'var(--error)',
                                        border: '1px solid var(--error)',
                                        borderRadius: 'var(--radius)',
                                        cursor: 'pointer',
                                        fontWeight: 500,
                                        transition: 'var(--transition)',
                                        opacity: 0.7,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: 6
                                    }}
                                >
                                    <FiTrash2 size={16} /> Clear
                                </button>
                            </div>
                        </>
                    ) : (
                        <div style={{ padding: 16, textAlign: 'center' }}>
                            <p style={{ color: 'var(--muted-foreground)', marginBottom: 16 }}>No API key configured</p>
                            <button
                                onClick={() => setIsEditing(true)}
                                style={{
                                    padding: '12px 24px',
                                    background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: 'var(--radius)',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'var(--transition)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 8
                                }}
                            >
                                <FiPlus size={18} /> Add API Key
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <div style={{
                    background: 'var(--bg-secondary)',
                    padding: 20,
                    borderRadius: 'var(--radius-lg)',
                    marginBottom: 24,
                    border: '1px solid var(--accent)'
                }}>
                    <label style={{ display: 'block', marginBottom: 12, fontSize: '0.875rem', fontWeight: 600, color: 'var(--text)' }}>
                        Enter LLM API Key
                    </label>
                    <textarea
                        value={tempKey}
                        onChange={e => setTempKey(e.target.value)}
                        placeholder="Paste your LLM API key here (e.g., sk-... from OpenAI, or your LLM provider's key)"
                        style={{
                            width: '100%',
                            padding: '12px 16px',
                            borderRadius: 'var(--radius)',
                            border: '2px solid var(--accent)',
                            background: 'var(--card)',
                            color: 'var(--text)',
                            fontSize: '0.9rem',
                            fontFamily: 'Monaco, monospace',
                            outline: 'none',
                            marginBottom: 16,
                            minHeight: '80px',
                            resize: 'vertical'
                        }}
                    />
                    <div style={{ display: 'flex', gap: 12 }}>
                        <button
                            onClick={saveKey}
                            style={{
                                flex: 1,
                                padding: '12px',
                                background: 'var(--accent)',
                                color: 'white',
                                border: 'none',
                                borderRadius: 'var(--radius)',
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: 'var(--transition)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 6
                            }}
                        >
                            <FiCheck size={16} /> Save Key
                        </button>
                        <button
                            onClick={() => setIsEditing(false)}
                            style={{
                                flex: 1,
                                padding: '12px',
                                background: 'var(--card)',
                                color: 'var(--text)',
                                border: '1px solid var(--border)',
                                borderRadius: 'var(--radius)',
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: 'var(--transition)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 6
                            }}
                        >
                            <FiX size={16} /> Cancel
                        </button>
                    </div>
                    {saved && (
                        <div style={{
                            marginTop: 12,
                            padding: '12px 16px',
                            background: 'var(--success)',
                            color: 'white',
                            borderRadius: 'var(--radius)',
                            fontSize: '0.875rem',
                            textAlign: 'center',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 6
                        }}>
                            <FiCheck size={16} /> API Key saved successfully!
                        </div>
                    )}
                </div>
            )}

            <div style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--warning)',
                padding: 16,
                borderRadius: 'var(--radius)',
                fontSize: '0.875rem',
                opacity: 0.8
            }}>
                <strong style={{ color: 'var(--warning)', display: 'flex', alignItems: 'center', gap: 8 }}><FiAlertTriangle size={18} /> API Key Security Guidelines</strong>
                <ul style={{ margin: '8px 0 0', color: 'var(--text-secondary)', paddingLeft: 20, lineHeight: 1.6 }}>
                    <li>Never share your API key with anyone, including support staff</li>
                    <li>Do not commit keys to version control, .env files, or code repositories</li>
                    <li>Rotate keys periodically for enhanced security</li>
                    <li>Use environment variables or secure vaults in production</li>
                    <li>Monitor API usage for suspicious activity</li>
                    <li>Delete unused keys immediately to minimize risk</li>
                </ul>
            </div>

            <div style={{
                background: 'var(--bg-secondary)',
                padding: 20,
                borderRadius: 'var(--radius-lg)',
                marginTop: 24,
                border: '1px solid var(--border)'
            }}>
                <h4 style={{ fontSize: '1rem', marginBottom: 16, color: 'var(--text)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <FiLink2 size={20} /> Public Chat Link
                </h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', marginBottom: 16 }}>
                    Share this link to allow users to chat with your knowledge base without logging in
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                    <code style={{
                        flex: 1,
                        background: 'var(--card)',
                        padding: '12px 16px',
                        borderRadius: 'var(--radius)',
                        fontSize: '0.85rem',
                        border: '1px solid var(--border)',
                        fontFamily: 'Monaco, monospace',
                        color: 'var(--text)',
                        wordBreak: 'break-all'
                    }}>
                        {getChatLink()}
                    </code>
                    <button
                        onClick={copyChatLink}
                        style={{
                            padding: '12px',
                            background: chatLinkCopied ? 'var(--success)' : 'var(--card)',
                            color: chatLinkCopied ? 'white' : 'var(--text)',
                            border: `1px solid ${chatLinkCopied ? 'var(--success)' : 'var(--border)'}`,
                            borderRadius: 'var(--radius)',
                            cursor: 'pointer',
                            transition: 'var(--transition)',
                            whiteSpace: 'nowrap',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                        title="Copy chat link"
                    >
                        {chatLinkCopied ? <FiCheck size={20} /> : <FiCopy size={20} />}
                    </button>
                </div>
                <button
                    onClick={openChatWindow}
                    style={{
                        width: '100%',
                        padding: '12px',
                        background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: 'var(--radius)',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'var(--transition)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8
                    }}
                >
                    <FiMessageSquare size={18} /> Open Chat Window
                </button>
            </div>
        </div>
    )
}
