import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchInteractions, addChatMessage, logInteractionChat, logInteractionForm } from './store';
import Navbar from './components/Navbar';
import History from './pages/History';

function LogInteraction() {
    const getTodayDate = () => new Date().toISOString().split('T')[0];
    const getCurrentTime = () => {
        const now = new Date();
        return now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    };

    const [chatMsg, setChatMsg] = useState('');
    const [formData, setFormData] = useState({
        hcp_name: '',
        hospital: '',
        interaction_type: 'Meeting',
        product_discussed: '',
        notes: '',
        interaction_date: getTodayDate(),
        interaction_time: getCurrentTime(),
        follow_up_date: '',
        sentiment: 'Neutral',
        materials_shared: '',
        summary: '',
        suggestions: ''
    });

    const { chatSession, loading, extractedEntities } = useSelector(state => state.crm);
    const dispatch = useDispatch();

    useEffect(() => {
        if (extractedEntities) {
            const extractString = (val, prev, regex) => {
                if (typeof val === 'string') {
                    const match = val.match(regex);
                    if (match) return match[0];
                } else if (typeof val === 'object' && val !== null) {
                    // Try to extract from first key if LLM nested it
                    const strVal = Object.values(val)[0];
                    if (typeof strVal === 'string') {
                        const match = strVal.match(regex);
                        if (match) return match[0];
                    }
                }
                return prev;
            };

            setFormData(prev => ({
                ...prev,
                hcp_name: typeof extractedEntities.hcp_name === 'string' ? extractedEntities.hcp_name : prev.hcp_name,
                hospital: typeof extractedEntities.hospital === 'string' ? extractedEntities.hospital : prev.hospital,
                interaction_type: typeof extractedEntities.interaction_type === 'string' ? extractedEntities.interaction_type : prev.interaction_type,
                product_discussed: typeof extractedEntities.product_discussed === 'string' ? extractedEntities.product_discussed : prev.product_discussed,
                notes: typeof extractedEntities.notes === 'string' ? extractedEntities.notes : prev.notes,
                interaction_date: extractString(extractedEntities.interaction_date, prev.interaction_date, /\d{4}-\d{2}-\d{2}/),
                interaction_time: extractString(extractedEntities.interaction_time, prev.interaction_time, /\d{2}:\d{2}/),
                follow_up_date: extractString(extractedEntities.follow_up_date, prev.follow_up_date, /\d{4}-\d{2}-\d{2}/),
                sentiment: typeof extractedEntities.sentiment === 'string' ? extractedEntities.sentiment : prev.sentiment,
                materials_shared: typeof extractedEntities.materials_shared === 'string' ? extractedEntities.materials_shared : prev.materials_shared,
                summary: typeof extractedEntities.summary === 'string' ? extractedEntities.summary : prev.summary,
                suggestions: typeof extractedEntities.suggestions === 'string' ? extractedEntities.suggestions : prev.suggestions,
            }));
        }
    }, [extractedEntities]);

    const handleAISend = () => {
        if (!chatMsg.trim()) return;
        dispatch(addChatMessage({ role: 'user', content: chatMsg }));
        dispatch(logInteractionChat(chatMsg));
        setChatMsg('');
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        dispatch(logInteractionForm(formData));
        alert('Interaction logged successfully!');
    };

    return (
        <div className="animate-fade" style={{ padding: '0 2rem 2rem' }}>
            <header className="header-title">Log HCP Interaction</header>
            <main className="layout-grid">
                <section className="card card-main">
                    <form onSubmit={handleFormSubmit}>
                        <div className="section-title">Interaction Details</div>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>HCP Name</label>
                                <input placeholder="HCP Name" value={formData.hcp_name} onChange={(e) => setFormData({ ...formData, hcp_name: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Interaction Type</label>
                                <select value={formData.interaction_type} onChange={(e) => setFormData({ ...formData, interaction_type: e.target.value })}>
                                    <option>Meeting</option><option>Call</option><option>Visit</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-grid">
                            <div className="form-group"><label>Date</label><input type="date" value={formData.interaction_date} onChange={(e) => setFormData({ ...formData, interaction_date: e.target.value })} /></div>
                            <div className="form-group"><label>Time</label><input type="time" value={formData.interaction_time} onChange={(e) => setFormData({ ...formData, interaction_time: e.target.value })} /></div>
                        </div>
                        <div className="form-group"><label>Attendees</label><input placeholder="Enter names or search..." /></div>
                        <div className="form-group" style={{ position: 'relative' }}>
                            <label>Topics Discussed</label>
                            <textarea placeholder="Enter key discussion points..." rows="3" value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })}></textarea>
                            <button type="button" className="voice-btn" style={{ position: 'absolute', right: '10px', bottom: '10px', padding: '4px', background: 'transparent', border: 'none' }}>🎤</button>
                        </div>
                        <button type="button" className="voice-btn" style={{ marginBottom: '1.5rem' }}>✨ Summarize from Voice Note (Requires Consent)</button>
                        <div className="materials-section">
                            <label style={{ color: 'var(--text-main)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>Materials Shared / Samples Distributed</label>
                            <div className="material-box" style={{ marginTop: '0.5rem' }}>
                                <div className="material-header"><span style={{ fontSize: '0.8rem', fontWeight: '500' }}>Materials Shared</span><button type="button" className="add-btn">🔍 Search/Add</button></div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{formData.materials_shared || 'No materials added.'}</div>
                            </div>
                            <div className="material-box">
                                <div className="material-header"><span style={{ fontSize: '0.8rem', fontWeight: '500' }}>Samples Distributed</span><button type="button" className="add-btn">✚ Add Sample</button></div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                    {formData.materials_shared?.toLowerCase().includes('sample') ? formData.materials_shared : 'No samples added.'}
                                </div>
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Observed/Inferred HCP Sentiment</label>
                            <div className="sentiment-group">
                                <label className="sentiment-option"><input type="radio" name="sentiment" checked={formData.sentiment === 'Positive'} onChange={() => setFormData({ ...formData, sentiment: 'Positive' })} /> 🟢 Positive</label>
                                <label className="sentiment-option"><input type="radio" name="sentiment" checked={formData.sentiment === 'Neutral'} onChange={() => setFormData({ ...formData, sentiment: 'Neutral' })} /> 🟡 Neutral</label>
                                <label className="sentiment-option"><input type="radio" name="sentiment" checked={formData.sentiment === 'Negative'} onChange={() => setFormData({ ...formData, sentiment: 'Negative' })} /> 🔴 Negative</label>
                            </div>
                        </div>
                        <div className="form-group"><label>Outcomes</label><textarea placeholder="Key outcomes or agreements..." rows="5" value={formData.summary} onChange={(e) => setFormData({ ...formData, summary: e.target.value })}></textarea></div>
                        <div className="form-group"><label>Follow-up Actions</label><textarea placeholder="Enter next steps or tasks..." rows="5" value={formData.suggestions} onChange={(e) => setFormData({ ...formData, suggestions: e.target.value })}></textarea></div>
                        <button type="submit" className="btn-primary" style={{ width: '100%', padding: '10px', background: '#64748b', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' }}>
                            Save Structured Interaction
                        </button>
                        <div className="ai-suggestions" style={{ marginTop: '2rem' }}>
                            <h4 style={{ color: 'var(--primary)', fontWeight: '700', marginBottom: '0.8rem' }}>✨ AI Next Steps Suggestions:</h4>
                            {chatSession.length > 0 && [...chatSession].reverse().find(m => m.role === 'ai')?.suggestion ? (
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', background: '#f5f3ff', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid var(--accent)' }}>
                                    {([...chatSession].reverse().find(m => m.role === 'ai')?.suggestion || "").split('\n').map((line, i) => <p key={i} style={{ marginBottom: '0.3rem' }}>{line}</p>)}
                                </div>
                            ) : (
                                <div style={{ opacity: 0.6 }}>
                                    <a href="#" className="suggestion-link">Log an interaction via AI to see personalized suggestions</a>
                                </div>
                            )}
                        </div>
                    </form>
                </section>
                <aside className="card ai-assistant-card">
                    <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '0.9rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span style={{ color: 'var(--primary)' }}>👤</span> AI Assistant</h3>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Log interaction via chat</p>
                    </div>
                    <div className="chat-history">
                        {chatSession.length === 0 ? <div className="ai-intro-box">Log interaction details here...</div> : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {chatSession.map((msg, i) => <div key={i} style={{ alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', background: msg.role === 'user' ? '#f1f5f9' : '#fff', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', maxWidth: '90%' }}>{msg.content}</div>)}
                            </div>
                        )}
                        {loading && <div style={{ fontSize: '0.7rem', color: 'var(--primary)', marginTop: '1rem' }}>Processing...</div>}
                    </div>
                    <div className="chat-input-wrapper" style={{ alignItems: 'flex-end' }}>
                        <textarea
                            placeholder="Describe interaction..."
                            value={chatMsg}
                            onChange={(e) => setChatMsg(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleAISend();
                                }
                            }}
                            rows="3"
                            style={{ resize: 'none', padding: '0.75rem', fontSize: '0.85rem' }}
                        />
                        <button className="log-btn" onClick={handleAISend} style={{ height: '40px' }}>🔺 Log</button>
                    </div>
                </aside>
            </main>
        </div>
    );
}

function Dashboard() {
    return (
        <div className="animate-fade" style={{ padding: '0 2rem' }}>
            <header className="header-title">Sales Performance Overview</header>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card" style={{ padding: '1.5rem', background: '#fff' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Interactions</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '800', marginTop: '0.5rem' }}>142</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--success-text)', marginTop: '0.4rem' }}>↑ 12.5% this month</div>
                </div>
                <div className="card" style={{ padding: '1.5rem', background: '#fff' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Conversion Rate</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '800', marginTop: '0.5rem' }}>8.2%</div>
                    <div style={{ fontSize: '0.7rem', color: '#166534', marginTop: '0.4rem' }}>↑ 2.1% this month</div>
                </div>
                <div className="card" style={{ padding: '1.5rem', background: '#fff' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Active HCPs</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '800', marginTop: '0.5rem' }}>3,109</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>Currently assigned</div>
                </div>
                <div className="card" style={{ padding: '1.5rem', background: '#6366f1', color: '#fff' }}>
                    <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>AI Efficiency</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '800', marginTop: '0.5rem' }}>89%</div>
                    <div style={{ fontSize: '0.7rem', opacity: 0.7, marginTop: '0.4rem' }}>Automated Logging</div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div className="card">
                    <h3 style={{ fontSize: '0.9rem', fontWeight: '700', marginBottom: '1.5rem' }}>Monthly HCP Engagement Trend</h3>
                    <div style={{ height: '220px', display: 'flex', alignItems: 'flex-end', gap: '1rem', paddingBottom: '1rem' }}>
                        {[45, 78, 52, 90, 65, 82, 95].map((h, i) => (
                            <div key={i} style={{ flex: 1, background: 'var(--primary)', height: `${h}%`, borderRadius: '4px 4px 0 0', position: 'relative' }}>
                                <div style={{ position: 'absolute', bottom: '-20px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.6rem', color: 'var(--text-muted)' }}>M{i + 1}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="card">
                    <h3 style={{ fontSize: '0.9rem', fontWeight: '700', marginBottom: '1.5rem' }}>Sentiment & Success Distribution</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', height: '220px' }}>
                        <div style={{ position: 'relative', width: '150px', height: '150px' }}>
                            <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                                <circle cx="18" cy="18" r="15.8" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                                <circle cx="18" cy="18" r="15.8" fill="none" stroke="var(--primary)" strokeWidth="3" strokeDasharray="75, 100" />
                                <circle cx="18" cy="18" r="15.8" fill="none" stroke="#22c55e" strokeWidth="3" strokeDasharray="25, 100" strokeDashoffset="-75" />
                            </svg>
                            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                                <div style={{ fontSize: '1.2rem', fontWeight: '800' }}>82%</div>
                                <div style={{ fontSize: '0.55rem', color: 'var(--text-muted)' }}>POSITIVE</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }}></span> Visit Success</div>
                            <div style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e' }}></span> Product Adoption</div>
                            <div style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#e2e8f0' }}></span> Neutral/Pending</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function App() {
    const [view, setView] = useState('log');
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchInteractions());
    }, [dispatch]);

    return (
        <div className="app-container" style={{ padding: 0 }}>
            <Navbar activeView={view} setView={setView} />
            {view === 'log' && <LogInteraction />}
            {view === 'history' && <History />}
            {view === 'dashboard' && <Dashboard />}
        </div>
    );
}

export default App;
