import { useApp } from '../context/AppContext';
import { User, ShieldCheck, ArrowRight } from 'lucide-react';

export default function LandingPage() {
    const { setUserRole } = useApp();

    return (
        <div className="container fade-in" style={{ padding: '4rem 0', textAlign: 'center' }}>
            <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', background: 'linear-gradient(to right, var(--primary), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                ClaimFlow AI
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '4rem', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
                Experience the future of insurance claims. Autonomous, empathetic, and instant.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '900px', margin: '0 auto' }}>

                {/* Policyholder Card */}
                <div className="card" style={{ textAlign: 'left', cursor: 'pointer', transition: 'transform 0.2s' }}
                    onClick={() => setUserRole('policyholder')}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <div style={{ background: '#eff6ff', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--accent)' }}>
                        <User size={24} />
                    </div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>I'm a Policyholder</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                        File a new claim instantly using our AI assistant. No forms, just chat.
                    </p>
                    <div style={{ color: 'var(--accent)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        Start Claim <ArrowRight size={16} />
                    </div>
                </div>

                {/* Adjuster Card */}
                <div className="card" style={{ textAlign: 'left', cursor: 'pointer', transition: 'transform 0.2s' }}
                    onClick={() => setUserRole('adjuster')}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <div style={{ background: '#f0fdf4', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--success)' }}>
                        <ShieldCheck size={24} />
                    </div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>I'm an Adjuster</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                        Review AI-processed claims, approve settlements, and manage exceptions.
                    </p>
                    <div style={{ color: 'var(--success)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        Open Dashboard <ArrowRight size={16} />
                    </div>
                </div>

            </div>
        </div>
    );
}
