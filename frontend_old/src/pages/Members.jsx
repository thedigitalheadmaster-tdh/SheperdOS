
import React, { useState } from 'react';
import { MEMBERS } from '../data/mockData';

const Members = () => {
    // Local state for demo purposes, initialized with mock data
    const [members, setMembers] = useState(MEMBERS);
    const [searchTerm, setSearchTerm] = useState('');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingMember, setEditingMember] = useState(null);
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        address: '', // Keeping address for UI friendliness even if not in MVP schema strict
        membership_status: 'Member',
        date_of_birth: new Date().toISOString().split('T')[0], // Mapped to joinDate or DOB? Schema has date_of_birth
        gender: 'Male'
    });

    const filteredMembers = members.filter(member =>
        member.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleEditClick = (member) => {
        setEditingMember(member);
        setFormData(member);
        setIsFormOpen(true);
    };

    const handleDeleteClick = (id) => {
        if (window.confirm('Are you sure you want to delete this member?')) {
            setMembers(members.filter(m => m.id !== id));
        }
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        if (editingMember) {
            setMembers(members.map(m => m.id === editingMember.id ? { ...formData, id: m.id } : m));
        } else {
            const newMember = {
                ...formData,
                id: crypto.randomUUID(), // Use UUID
                church_id: "c1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d", // Hardcoded for demo
                created_at: new Date().toISOString()
            };
            setMembers([...members, newMember]);
        }
        closeForm();
    };

    const closeForm = () => {
        setIsFormOpen(false);
        setEditingMember(null);
        setFormData({
            first_name: '',
            last_name: '',
            email: '',
            phone: '',
            address: '',
            membership_status: 'Member',
            date_of_birth: new Date().toISOString().split('T')[0],
            gender: 'Male'
        });
    };

    const getStatusBadgeClass = (status) => {
        switch (status) {
            case 'Member': return 'badge badge-success'; // Green
            case 'Leader': return 'badge badge-primary'; // Blue
            default: return 'badge badge-neutral'; // Gray
        }
    };

    return (
        <div className="container" style={{ position: 'relative' }}>
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Member Directory</h2>
                    <button className="btn btn-primary" onClick={() => setIsFormOpen(true)}>
                        + Add Member
                    </button>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ position: 'relative', maxWidth: '400px' }}>
                        <input
                            type="text"
                            className="input"
                            placeholder="Search members..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ paddingLeft: '2.5rem' }}
                        />
                        <span style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>🔍</span>
                    </div>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border)', textAlign: 'left' }}>
                                <th style={{ padding: '0.75rem' }}>Name</th>
                                <th style={{ padding: '0.75rem' }}>Email</th>
                                <th style={{ padding: '0.75rem' }}>Phone</th>
                                <th style={{ padding: '0.75rem' }}>Status</th>
                                <th style={{ padding: '0.75rem' }}>DOB</th>
                                <th style={{ padding: '0.75rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredMembers.map(member => (
                                <tr key={member.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '0.75rem', fontWeight: 500 }}>
                                        {member.first_name} {member.last_name}
                                    </td>
                                    <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>
                                        {member.email}
                                    </td>
                                    <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>
                                        {member.phone}
                                    </td>
                                    <td style={{ padding: '0.75rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.5rem',
                                            borderRadius: '9999px',
                                            fontSize: '0.75rem',
                                            fontWeight: 500,
                                            backgroundColor: member.membership_status === 'Member' ? '#d1fae5' : member.membership_status === 'Leader' ? '#dbeafe' : '#f3f4f6',
                                            color: member.membership_status === 'Member' ? '#065f46' : member.membership_status === 'Leader' ? '#1e40af' : '#374151'
                                        }}>
                                            {member.membership_status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>
                                        {member.date_of_birth}
                                    </td>
                                    <td style={{ padding: '0.75rem', display: 'flex', gap: '0.5rem' }}>
                                        <button
                                            className="btn btn-outline"
                                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                                            onClick={() => handleEditClick(member)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="btn btn-outline"
                                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', color: 'var(--danger)', borderColor: 'var(--danger)' }}
                                            onClick={() => handleDeleteClick(member.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {filteredMembers.length === 0 && (
                        <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                            No members found matching your search.
                        </div>
                    )}
                </div>
            </div>

            {isFormOpen && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    backdropFilter: 'blur(4px)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 1000
                }}>
                    <div className="card" style={{ width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto', border: '1px solid var(--border-highlight)' }}>
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 700 }}>
                            {editingMember ? 'Edit Member' : 'Add New Member'}
                        </h3>
                        <form onSubmit={handleFormSubmit}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>First Name</label>
                                    <input
                                        type="text"
                                        name="first_name"
                                        className="input"
                                        value={formData.first_name}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Last Name</label>
                                    <input
                                        type="text"
                                        name="last_name"
                                        className="input"
                                        value={formData.last_name}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="input"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Phone</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    className="input"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                />
                            </div>

                            {/* Address - kept for UI but maybe not in strict schema 
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    className="input"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                />
                            </div>
                            */}

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Status</label>
                                    <select
                                        name="membership_status"
                                        className="input"
                                        value={formData.membership_status}
                                        onChange={handleInputChange}
                                    >
                                        <option value="Member">Member</option>
                                        <option value="Leader">Leader</option>
                                        <option value="Visitor">Visitor</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Gender</label>
                                    <select
                                        name="gender"
                                        className="input"
                                        value={formData.gender}
                                        onChange={handleInputChange}
                                    >
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                    </select>
                                </div>
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Date of Birth</label>
                                <input
                                    type="date"
                                    name="date_of_birth"
                                    className="input"
                                    value={formData.date_of_birth}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                                <button type="button" className="btn btn-outline" onClick={closeForm}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    {editingMember ? 'Save Changes' : 'Add Member'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
export default Members;
