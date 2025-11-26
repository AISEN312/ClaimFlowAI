import { useState } from 'react';
import { useApp } from '../context/AppContext';
import ClaimCard from '../components/ClaimCard';
import ClaimDetail from '../components/ClaimDetail';
import { Filter, Search } from 'lucide-react';

export default function AdjusterDashboard() {
    const { claims, updateClaimStatus } = useApp();
    const [selectedClaimId, setSelectedClaimId] = useState(null);
    const [filter, setFilter] = useState('all');

    const selectedClaim = claims.find(c => c.id === selectedClaimId);

    const handleApprove = (id) => {
        updateClaimStatus(id, 'approved');
    };

    const filteredClaims = claims.filter(c => {
        if (filter === 'all') return true;
        return c.status === filter;
    });

    return (
        <div className="container fade-in" style={{ height: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Claims Inbox</h1>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ position: 'relative' }}>
                        <Search size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                        <input
                            type="text"
                            placeholder="Search claims..."
                            style={{ padding: '0.5rem 0.5rem 0.5rem 2.5rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0', width: '250px' }}
                        />
                    </div>
                    <button className="btn btn-ghost" style={{ border: '1px solid #e2e8f0' }}>
                        <Filter size={18} /> Filter
                    </button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '1.5rem', flex: 1, minHeight: 0 }}>
                {/* Left Column: List */}
                <div style={{ overflowY: 'auto', paddingRight: '0.5rem' }}>
                    {claims.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                            No claims found.
                        </div>
                    ) : (
                        filteredClaims.map(claim => (
                            <ClaimCard
                                key={claim.id}
                                claim={claim}
                                onClick={() => setSelectedClaimId(claim.id)}
                                isSelected={selectedClaimId === claim.id}
                            />
                        ))
                    )}
                </div>

                {/* Right Column: Detail */}
                <div style={{ height: '100%' }}>
                    <ClaimDetail claim={selectedClaim} onApprove={handleApprove} />
                </div>
            </div>
        </div>
    );
}
