import React from 'react';
import { useSelector } from 'react-redux';

const History = () => {
    const { interactions } = useSelector(state => state.crm);

    return (
        <div className="animate-fade" style={{ padding: '0 2rem 2rem' }}>
            <header className="header-title">HCP Interaction History</header>

            <div className="card" style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', padding: '0.5rem' }}>
                    <h3 style={{ fontSize: '0.9rem', fontWeight: '700' }}>Logged Engagements</h3>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <input
                            placeholder="Search HCPs, Products..."
                            style={{ width: '250px', padding: '0.5rem' }}
                        />
                        <button className="add-btn" style={{ padding: '0.5rem 1rem' }}>Export PDF</button>
                    </div>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                        <thead>
                            <tr style={{ background: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
                                <th style={{ textAlign: 'left', padding: '1rem' }}>HCP Name</th>
                                <th style={{ textAlign: 'left', padding: '1rem' }}>Engagement</th>
                                <th style={{ textAlign: 'left', padding: '1rem' }}>Product</th>
                                <th style={{ textAlign: 'left', padding: '1rem' }}>AI Summary</th>
                                <th style={{ textAlign: 'left', padding: '1rem' }}>Follow-up</th>
                                <th style={{ textAlign: 'left', padding: '1rem' }}>Sentiment</th>
                            </tr>
                        </thead>
                        <tbody>
                            {interactions.length === 0 ? (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                                        No interactions recorded yet. Use the "Log Interaction" tab to start.
                                    </td>
                                </tr>
                            ) : interactions.map((item, idx) => (
                                <tr key={idx} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }}>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ fontWeight: '700' }}>{item.hcp_name}</div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.hospital}</div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            background: 'var(--primary-light)',
                                            color: 'var(--primary)',
                                            padding: '2px 8px',
                                            borderRadius: '4px',
                                            fontSize: '0.7rem',
                                            fontWeight: '600'
                                        }}>{item.interaction_type}</span>
                                    </td>
                                    <td style={{ padding: '1rem', fontWeight: '500' }}>{item.product_discussed}</td>
                                    <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>
                                        <div style={{ maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {item.summary || 'Logged manually'}
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ fontSize: '0.8rem', fontWeight: '600' }}>{item.follow_up_date || 'N/A'}</div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            fontSize: '0.75rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '4px',
                                            color: item.sentiment === 'Positive' ? 'var(--success-text)' : item.sentiment === 'Negative' ? '#b91c1c' : 'var(--text-muted)',
                                            background: item.sentiment === 'Positive' ? 'var(--success-bg)' : item.sentiment === 'Negative' ? '#fee2e2' : '#f1f5f9',
                                            padding: '2px 8px',
                                            borderRadius: '12px',
                                            width: 'fit-content'
                                        }}>
                                            {item.sentiment === 'Positive' ? '🟢' : item.sentiment === 'Negative' ? '🔴' : '🟡'} {item.sentiment || 'Neutral'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default History;
