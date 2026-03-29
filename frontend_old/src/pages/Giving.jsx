import React, { useState } from 'react';
import { DONATIONS, MEMBERS } from '../data/mockData';

const Giving = () => {
    const [donations, setDonations] = useState(DONATIONS);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newDonation, setNewDonation] = useState({
        member_id: '',
        amount: '',
        category: 'Tithe',
        payment_method: 'EFT',
        donation_date: new Date().toISOString().split('T')[0]
    });

    // Calculate dynamic total
    const totalMonth = donations.reduce((acc, curr) => acc + Number(curr.amount), 0);

    const handleAddDonation = (e) => {
        e.preventDefault();

        const record = {
            id: crypto.randomUUID(),
            church_id: "c1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d",
            ...newDonation,
            member_id: newDonation.member_id, // Ensure type match (string uuid)
            amount: parseFloat(newDonation.amount),
            recorded_by: "u1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d",
            created_at: new Date().toISOString()
        };

        setDonations([...donations, record]);
        setIsAddModalOpen(false);
        setNewDonation({
            member_id: '',
            amount: '',
            category: 'Tithe',
            payment_method: 'EFT',
            donation_date: new Date().toISOString().split('T')[0]
        });
    };

    return (
        <div className="container" style={{ position: 'relative' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                <div className="card" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(16, 185, 129, 0.1) 100%)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                    <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Total Giving (This Month)</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem', color: 'var(--success)', letterSpacing: '-0.025em' }}>
                        R{totalMonth.toLocaleString()}
                    </div>
                </div>
            </div>

            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Recent Transactions</h2>
                    <button className="btn btn-primary" onClick={() => setIsAddModalOpen(true)}>
                        + Record Giving
                    </button>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border)', textAlign: 'left' }}>
                                <th style={{ padding: '0.75rem' }}>Date</th>
                                <th style={{ padding: '0.75rem' }}>Member</th>
                                <th style={{ padding: '0.75rem' }}>Type</th>
                                <th style={{ padding: '0.75rem' }}>Method</th>
                                <th style={{ padding: '0.75rem' }}>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {donations.map(record => {
                                const member = MEMBERS.find(m => m.id === record.member_id);
                                return (
                                    <tr key={record.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                        <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>
                                            {new Date(record.donation_date).toLocaleDateString()}
                                        </td>
                                        <td style={{ padding: '0.75rem', fontWeight: 500 }}>
                                            {member ? `${member.first_name} ${member.last_name}` : 'Unknown'}
                                        </td>
                                        <td style={{ padding: '0.75rem' }}>
                                            <span style={{
                                                padding: '0.25rem 0.5rem',
                                                borderRadius: '9999px',
                                                fontSize: '0.75rem',
                                                fontWeight: 500,
                                                backgroundColor: record.category === 'Tithe' ? 'rgba(99, 102, 241, 0.1)' : 'rgba(236, 72, 153, 0.1)',
                                                color: record.category === 'Tithe' ? 'var(--primary)' : 'var(--secondary)'
                                            }}>
                                                {record.category}
                                            </span>
                                        </td>
                                        <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>
                                            {record.payment_method}
                                        </td>
                                        <td style={{ padding: '0.75rem', fontWeight: 600, color: 'var(--text-main)' }}>
                                            R{record.amount.toFixed(2)}
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Donation Modal */}
            {isAddModalOpen && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)',
                    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                }}>
                    <div className="card" style={{ width: '100%', maxWidth: '450px', border: '1px solid var(--border-highlight)' }}>
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 700 }}>Record Donation</h3>
                        <form onSubmit={handleAddDonation}>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Member</label>
                                <select
                                    className="input"
                                    value={newDonation.member_id}
                                    onChange={(e) => setNewDonation({ ...newDonation, member_id: e.target.value })}
                                    required
                                >
                                    <option value="">Select Member...</option>
                                    {MEMBERS.map(m => (
                                        <option key={m.id} value={m.id}>{m.first_name} {m.last_name}</option>
                                    ))}
                                </select>
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Amount (R)</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    className="input"
                                    value={newDonation.amount}
                                    onChange={(e) => setNewDonation({ ...newDonation, amount: e.target.value })}
                                    required
                                />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Category</label>
                                    <select
                                        className="input"
                                        value={newDonation.category}
                                        onChange={(e) => setNewDonation({ ...newDonation, category: e.target.value })}
                                    >
                                        <option value="Tithe">Tithe</option>
                                        <option value="Offering">Offering</option>
                                        <option value="Special">Special</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Method</label>
                                    <select
                                        className="input"
                                        value={newDonation.payment_method}
                                        onChange={(e) => setNewDonation({ ...newDonation, payment_method: e.target.value })}
                                    >
                                        <option value="EFT">EFT</option>
                                        <option value="Cash">Cash</option>
                                        <option value="Card">Card</option>
                                    </select>
                                </div>
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Date</label>
                                <input
                                    type="date"
                                    className="input"
                                    value={newDonation.donation_date}
                                    onChange={(e) => setNewDonation({ ...newDonation, donation_date: e.target.value })}
                                    required
                                />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                                <button type="button" className="btn btn-outline" onClick={() => setIsAddModalOpen(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary">Record</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Giving;
