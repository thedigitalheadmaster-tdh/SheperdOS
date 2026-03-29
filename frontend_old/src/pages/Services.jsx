import React, { useState } from 'react';
import { EVENTS, ATTENDANCE, MEMBERS } from '../data/mockData';

const Services = () => {
    // Local state for demo purposes
    const [services, setServices] = useState(EVENTS);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [selectedService, setSelectedService] = useState(null);
    const [attendees, setAttendees] = useState({}); // Map serviceId -> Set(memberIds)

    // Initialize mock attendance
    // In a real app, this would be fetched. For demo, we parse the flat ATTENDANCE list.
    // We'll do this lazily or in a useEffect usually, but for this simple mock:
    // We won't pre-populate 'attendees' state from ATTENDANCE for every service automatically 
    // to keep the component simple, but strictly speaking we should. 
    // Let's just allow new attendance taking for the demo.

    // Form state for new service
    const [newService, setNewService] = useState({
        name: '',
        event_date: new Date().toISOString().split('T')[0],
        type: 'Sunday',
    });

    const handleAddService = (e) => {
        e.preventDefault();
        const service = {
            ...newService,
            id: crypto.randomUUID(),
            church_id: "c1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d",
            created_at: new Date().toISOString()
        };
        setServices([...services, service]);
        setIsAddModalOpen(false);
        setNewService({
            name: '',
            event_date: new Date().toISOString().split('T')[0],
            type: 'Sunday',
        });
    };

    const handleOpenAttendance = (service) => {
        setSelectedService(service);
        // Load existing attendance for this service if we had it in a map
        // For now, we start fresh or would need to filter ATTENDANCE
        const currentAttendees = new Set(
            ATTENDANCE
                .filter(a => a.event_id === service.id && a.status === 'Present')
                .map(a => a.member_id)
        );
        setAttendees(prev => ({ ...prev, [service.id]: currentAttendees }));
    };

    const toggleAttendance = (memberId) => {
        if (!selectedService) return;

        setAttendees(prev => {
            const serviceAttendees = new Set(prev[selectedService.id] || []);
            if (serviceAttendees.has(memberId)) {
                serviceAttendees.delete(memberId);
            } else {
                serviceAttendees.add(memberId);
            }
            return {
                ...prev,
                [selectedService.id]: serviceAttendees
            };
        });
    };

    const saveAttendance = () => {
        // Here we would sync 'attendees[selectedService.id]' back to the backend
        // For the mock, we just close the modal.
        // The UI will reflect the count if we calculated it dynamically from 'attendees' state
        // but our main table uses the static list. 
        // To make the table update, we'd need to compute count from 'attendees' or update the service object if it had a count field.
        // The customized mock data doesn't have a count field on EVENT, it's normalized.
        // So the table generic count might show '-' or we calculate it.
        setSelectedService(null);
    };

    // Helper to get count for table
    const getAttendanceCount = (serviceId) => {
        // If we have local state edits, use those
        if (attendees[serviceId]) return attendees[serviceId].size;
        // Fallback to initial mock data
        return ATTENDANCE.filter(a => a.event_id === serviceId && a.status === 'Present').length;
    };

    return (
        <div className="container" style={{ position: 'relative' }}>
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Service History</h2>
                    <button className="btn btn-primary" onClick={() => setIsAddModalOpen(true)}>
                        + New Service
                    </button>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border)', textAlign: 'left' }}>
                                <th style={{ padding: '0.75rem' }}>Service Name</th>
                                <th style={{ padding: '0.75rem' }}>Date</th>
                                <th style={{ padding: '0.75rem' }}>Type</th>
                                <th style={{ padding: '0.75rem' }}>Attendance</th>
                                <th style={{ padding: '0.75rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {services.map(service => (
                                <tr key={service.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '0.75rem', fontWeight: 500 }}>
                                        {service.name}
                                    </td>
                                    <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>
                                        {new Date(service.event_date).toLocaleDateString()}
                                    </td>
                                    <td style={{ padding: '0.75rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.5rem',
                                            borderRadius: '9999px',
                                            fontSize: '0.75rem',
                                            fontWeight: 500,
                                            backgroundColor: '#f3f4f6',
                                            color: '#374151'
                                        }}>
                                            {service.type}
                                        </span>
                                    </td>
                                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>
                                        {getAttendanceCount(service.id)}
                                    </td>
                                    <td style={{ padding: '0.75rem' }}>
                                        <button
                                            className="btn btn-outline"
                                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                                            onClick={() => handleOpenAttendance(service)}
                                        >
                                            Attendance
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Service Modal */}
            {isAddModalOpen && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)',
                    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                }}>
                    <div className="card" style={{ width: '100%', maxWidth: '400px', border: '1px solid var(--border-highlight)' }}>
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 700 }}>Add New Service</h3>
                        <form onSubmit={handleAddService}>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Service Name</label>
                                <input
                                    type="text"
                                    className="input"
                                    value={newService.name}
                                    onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Date</label>
                                <input
                                    type="date"
                                    className="input"
                                    value={newService.event_date}
                                    onChange={(e) => setNewService({ ...newService, event_date: e.target.value })}
                                    required
                                />
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Type</label>
                                <select
                                    className="input"
                                    value={newService.type}
                                    onChange={(e) => setNewService({ ...newService, type: e.target.value })}
                                >
                                    <option value="Sunday">Sunday Service</option>
                                    <option value="Prayer">Prayer Meeting</option>
                                    <option value="Event">Event</option>
                                </select>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                                <button type="button" className="btn btn-outline" onClick={() => setIsAddModalOpen(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary">Add Service</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Attendance Modal */}
            {selectedService && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)',
                    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                }}>
                    <div className="card" style={{ width: '100%', maxWidth: '600px', maxHeight: '80vh', display: 'flex', flexDirection: 'column', border: '1px solid var(--border-highlight)' }}>
                        <div style={{ marginBottom: '1rem' }}>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Attendance: {selectedService.name}</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>{new Date(selectedService.event_date).toLocaleDateString()}</p>
                        </div>

                        <div style={{ overflowY: 'auto', flex: 1, border: '1px solid var(--border)', borderRadius: '0.5rem', padding: '1rem' }}>
                            {MEMBERS.map(member => {
                                const isPresent = (attendees[selectedService.id] || new Set()).has(member.id);
                                return (
                                    <div key={member.id}
                                        onClick={() => toggleAttendance(member.id)}
                                        style={{
                                            display: 'flex', alignItems: 'center', padding: '0.75rem',
                                            borderBottom: '1px solid var(--border)', cursor: 'pointer',
                                            backgroundColor: isPresent ? 'var(--surface-hover)' : 'transparent',
                                            borderRadius: 'var(--radius-sm)',
                                            marginBottom: '0.25rem'
                                        }}
                                    >
                                        <div style={{
                                            width: '18px', height: '18px', borderRadius: '4px',
                                            border: isPresent ? 'none' : '2px solid var(--text-secondary)',
                                            backgroundColor: isPresent ? 'var(--success)' : 'transparent',
                                            marginRight: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: 'black', fontSize: '12px'
                                        }}>
                                            {isPresent && '✓'}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 500 }}>{member.first_name} {member.last_name}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{member.membership_status}</div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                            <div style={{ fontWeight: 600 }}>
                                Present: {(attendees[selectedService.id] || new Set()).size}
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button type="button" className="btn btn-outline" onClick={() => setSelectedService(null)}>Cancel</button>
                                <button type="button" className="btn btn-primary" onClick={saveAttendance}>Save Attendance</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
export default Services;
