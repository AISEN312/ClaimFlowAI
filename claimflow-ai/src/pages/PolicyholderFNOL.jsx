import { useState } from 'react';
import ChatInterface from '../components/ChatInterface';
import { useApp } from '../context/AppContext';
import { ArrowLeft, CheckCircle } from 'lucide-react';

export default function PolicyholderFNOL() {
    const { setUserRole, addClaim } = useApp();
    const [completed, setCompleted] = useState(false);

    const handleChatComplete = (data) => {
        addClaim({
            ...data,
            policyHolder: "Jane Doe",
            policyNumber: "POL-883920",
            vehicle: "2021 Tesla Model 3"
        });
        setCompleted(true);
    };

    if (completed) {
        return (
            <div className="container fade-in" style={{ padding: '2rem', textAlign: 'center' }}>
                <div className="card" style={{ maxWidth: '600px', margin: '0 auto', padding: '3rem' }}>
                    <div style={{ color: 'var(--success)', marginBottom: '1rem' }}>
                        <CheckCircle size={64} />
                    </div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Claim Submitted Successfully</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                        Your claim has been instantly processed by our AI. An adjuster will review the settlement offer shortly.
                    </p>
                    <button className="btn btn-primary" onClick={() => setUserRole('landing')}>
                        Return to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container fade-in">
            <div style={{ marginBottom: '1rem' }}>
                <button className="btn btn-ghost" onClick={() => setUserRole('landing')}>
                    <ArrowLeft size={16} /> Back
                </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 700 }}>Report an Incident</h1>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                        Our AI agent will guide you through the process. It takes less than 2 minutes.
                    </p>
                    <div className="card" style={{ background: '#eff6ff', border: '1px solid #dbeafe' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem', color: '#1e40af' }}>What to expect</h3>
                        <ul style={{ paddingLeft: '1.5rem', color: '#1e3a8a', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <li>Describe the accident</li>
                            <li>Upload photos of damage</li>
                            <li>Get instant confirmation</li>
                        </ul>
                    </div>
                </div>

                <ChatInterface onComplete={handleChatComplete} />
            </div>
        </div>
    );
}
