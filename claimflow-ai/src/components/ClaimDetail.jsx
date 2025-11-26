import { useState } from 'react';
import { Check, X, AlertTriangle, FileText, DollarSign, Shield } from 'lucide-react';

export default function ClaimDetail({ claim, onApprove }) {
    const [isApproving, setIsApproving] = useState(false);

    const handleApprove = () => {
        setIsApproving(true);
        setTimeout(() => {
            onApprove(claim.id);
            setIsApproving(false);
        }, 1000);
    };

    if (!claim) {
        return (
            <div className="card" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                Select a claim to view details
            </div>
        );
    }

    return (
        <div className="card fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Claim #{claim.id}</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Policyholder: {claim.policyHolder} • {claim.policyNumber}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Risk Score</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--success)' }}>Low (12/100)</div>
                </div>
            </div>

            <div style={{ flex: 1, overflowY: 'auto' }}>
                {/* AI Analysis Section */}
                <div style={{ background: '#f0f9ff', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', border: '1px solid #bae6fd' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#0369a1', fontWeight: 600, marginBottom: '0.5rem' }}>
                        <Shield size={18} />
                        AI Liability Analysis
                    </div>
                    <p style={{ color: '#0c4a6e', fontSize: '0.9rem', lineHeight: '1.5' }}>
                        Based on the statement and damage photos, liability is determined to be 0% for the policyholder. The other driver rear-ended the vehicle.
                        <br /><br />
                        <strong>Recommendation:</strong> Approve repair estimate and initiate subrogation.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div>
                        <h4 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Incident Description</h4>
                        <p style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: 'var(--radius-md)', fontSize: '0.9rem' }}>
                            {claim.description}
                        </p>
                    </div>
                    <div>
                        <h4 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Damage Assessment</h4>
                        <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: 'var(--radius-md)', fontSize: '0.9rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                <span>Type:</span>
                                <span style={{ fontWeight: 500 }}>{claim.damageType}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>Est. Cost:</span>
                                <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>${claim.estimatedCost}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem', marginTop: '1rem', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                {claim.status !== 'approved' ? (
                    <>
                        <button className="btn btn-ghost" style={{ color: 'var(--danger)' }}>
                            <X size={18} /> Reject
                        </button>
                        <button className="btn btn-ghost" style={{ color: 'var(--warning)' }}>
                            <AlertTriangle size={18} /> Flag for SIU
                        </button>
                        <button
                            className="btn btn-primary"
                            style={{ background: 'var(--success)' }}
                            onClick={handleApprove}
                            disabled={isApproving}
                        >
                            {isApproving ? 'Processing...' : <><Check size={18} /> Approve Settlement</>}
                        </button>
                    </>
                ) : (
                    <div style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                        <CheckCircle size={20} /> Settlement Approved
                    </div>
                )}
            </div>
        </div>
    );
}
