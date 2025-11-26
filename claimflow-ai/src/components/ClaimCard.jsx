import { AlertCircle, CheckCircle, Clock, ChevronRight } from 'lucide-react';

export default function ClaimCard({ claim, onClick, isSelected }) {
    const getStatusColor = (status) => {
        switch (status) {
            case 'approved': return 'var(--success)';
            case 'analyzing': return 'var(--warning)';
            case 'submitted': return 'var(--accent)';
            default: return 'var(--text-secondary)';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'approved': return <CheckCircle size={16} />;
            case 'analyzing': return <Clock size={16} />;
            case 'submitted': return <AlertCircle size={16} />;
            default: return <Clock size={16} />;
        }
    };

    return (
        <div
            onClick={() => onClick(claim)}
            className="card"
            style={{
                padding: '1rem',
                marginBottom: '1rem',
                cursor: 'pointer',
                border: isSelected ? '2px solid var(--accent)' : '1px solid #e2e8f0',
                transition: 'all 0.2s',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}
        >
            <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <span style={{ fontWeight: 600 }}>#{claim.id}</span>
                    <span style={{
                        fontSize: '0.75rem',
                        padding: '0.1rem 0.5rem',
                        borderRadius: '999px',
                        background: '#f1f5f9',
                        color: getStatusColor(claim.status),
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                    }}>
                        {getStatusIcon(claim.status)}
                        {claim.status.toUpperCase()}
                    </span>
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    {claim.vehicle} • {new Date(claim.timestamp).toLocaleDateString()}
                </div>
            </div>
            <ChevronRight size={20} color="var(--text-secondary)" />
        </div>
    );
}
