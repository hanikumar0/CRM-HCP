import React from 'react';

const Navbar = ({ activeView, setView }) => {
    return (
        <nav className="glass-panel" style={{
            margin: '1.5rem 2rem',
            padding: '0.75rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'rgba(255, 255, 255, 0.9)',
            border: '1px solid var(--border)',
            borderRadius: '12px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <h1 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a' }}>
                    AI-First <span style={{ color: 'var(--primary)' }}>CRM</span>
                </h1>
                <div style={{
                    height: '20px',
                    width: '1px',
                    background: 'var(--border)',
                    margin: '0 0.5rem'
                }}></div>
                <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>
                    HCP Engagement Module
                </span>
            </div>

            <div style={{ display: 'flex', gap: '2rem' }}>
                <button
                    onClick={() => setView('dashboard')}
                    style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontSize: '0.85rem', fontWeight: '600',
                        color: activeView === 'dashboard' ? 'var(--primary)' : 'var(--text-muted)'
                    }}>
                    Dashboard
                </button>
                <button
                    onClick={() => setView('log')}
                    style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontSize: '0.85rem', fontWeight: '600',
                        color: activeView === 'log' ? 'var(--primary)' : 'var(--text-muted)'
                    }}>
                    Log Interaction
                </button>
                <button
                    onClick={() => setView('history')}
                    style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontSize: '0.85rem', fontWeight: '600',
                        color: activeView === 'history' ? 'var(--primary)' : 'var(--text-muted)'
                    }}>
                    Engagement History
                </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: '700' }}>Umesh Kumar</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Field Representative</div>
                </div>
                <div style={{
                    width: '36px', height: '36px',
                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    borderRadius: '50%',
                    display: 'flex', justifyContent: 'center', alignItems: 'center',
                    color: 'white', fontWeight: 'bold', fontSize: '0.8rem'
                }}>UK</div>
            </div>
        </nav>
    );
};

export default Navbar;
