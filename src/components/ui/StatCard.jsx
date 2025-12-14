export default function StatCard({ icon, title, value, change, color = 'var(--success)' }) {
    const isPositive = change && change.startsWith('+')

    return (
        <div style={{
            background: 'var(--card)',
            borderRadius: 'var(--radius-lg)',
            padding: '24px',
            boxShadow: 'var(--shadow)',
            border: '1px solid var(--border)',
            transition: 'var(--transition)',
            cursor: 'pointer'
        }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{
                    width: 48,
                    height: 48,
                    background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`,
                    borderRadius: 'var(--radius-lg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    color: 'white',
                    boxShadow: `0 4px 12px ${color}33`
                }}>
                    {icon}
                </div>
                {change && (
                    <span style={{
                        padding: '6px 12px',
                        borderRadius: '999px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        background: isPositive ? 'var(--success)' : 'var(--error)',
                        color: 'white'
                    }}>
                        {change}
                    </span>
                )}
            </div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 500, marginBottom: 8, color: 'var(--muted-foreground)', margin: 0 }}>{title}</h4>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text)', marginTop: 8 }}>{value}</div>
        </div>
    )
}
