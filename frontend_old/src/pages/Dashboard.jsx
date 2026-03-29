
import React from 'react';

const StatCard = ({ title, value, change, icon, trend, subLabel }) => {
    return (
        <div className="card" style={{ position: 'relative', overflow: 'hidden' }}>
            {/* Gradient Glow */}
            <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                width: '100%',
                height: '100%',
                background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(0,0,0,0) 70%)',
                zIndex: 0,
                pointerEvents: 'none'
            }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            width: '40px', height: '40px', borderRadius: '12px',
                            background: 'rgba(255,255,255,0.05)', display: 'flex',
                            alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem'
                        }}>
                            {icon}
                        </div>
                        <div>
                            <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{title}</h3>
                            {subLabel && <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{subLabel}</span>}
                        </div>
                    </div>
                    {trend && (
                        <div style={{
                            width: '24px', height: '24px', borderRadius: '50%',
                            background: trend === 'up' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                            color: trend === 'up' ? 'var(--success)' : 'var(--danger)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem'
                        }}>
                            {trend === 'up' ? '↗' : '↘'}
                        </div>
                    )}
                </div>

                <div style={{ marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.025em' }}>{value}</span>
                </div>

                {change && (
                    <div style={{ fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span className={trend === 'up' ? 'text-success' : 'text-danger'}>
                            {change}
                        </span>
                    </div>
                )}

                {/* Simulated Sparkline */}
                <div style={{
                    height: '4px', width: '100%', background: 'rgba(255,255,255,0.1)',
                    marginTop: '1.5rem', borderRadius: '2px', overflow: 'hidden'
                }}>
                    <div style={{
                        height: '100%', width: '60%',
                        background: trend === 'up' ? 'var(--success)' : 'var(--danger)',
                        borderRadius: '2px'
                    }} />
                </div>
            </div>
        </div>
    );
};

const Dashboard = ({ stats }) => {
    if (!stats) return <div>Loading stats...</div>;

    return (
        <div className="container">
            {/* Quick Actions / Featured */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card" style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)', border: '1px solid #4338ca', position: 'relative' }}>
                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <div className="badge badge-primary" style={{ marginBottom: '1rem', background: 'rgba(255,255,255,0.1)', color: 'white' }}>New Features</div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>ShepherdOS Pro</h2>
                        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
                            Advanced analytics and member tracking are now live. Check out the new reports section.
                        </p>
                        <button className="btn" style={{ background: 'white', color: '#312e81' }}>Explore Now</button>
                    </div>
                </div>

                <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', fontWeight: 600 }}>Quick Stats</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Active Members</span>
                        <span style={{ fontWeight: 600 }}>{stats.totalMembers}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Groups</span>
                        <span style={{ fontWeight: 600 }}>12</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Retention</span>
                        <span style={{ fontWeight: 600, color: 'var(--success)' }}>94%</span>
                    </div>
                </div>
            </div>

            <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Overview</h2>
                <select className="input" style={{ width: 'auto', paddingRight: '2.5rem' }}>
                    <option>Last 30 Days</option>
                    <option>This Week</option>
                </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <StatCard
                    title="Total Members"
                    subLabel="Active Congregation"
                    value={stats.totalMembers}
                    icon="👥"
                    change={`+${stats.newMembersThisMonth}`}
                    trend="up"
                />
                <StatCard
                    title="Avg. Attendance"
                    subLabel="Last Service"
                    value={stats.attendanceThisWeek}
                    icon="📅"
                    change="Stable"
                    trend="up"
                />
                <StatCard
                    title="Total Giving"
                    subLabel="This Month"
                    value={`R${stats.totalGivingThisMonth.toLocaleString()}`}
                    icon="💰"
                    change="+12.5%"
                    trend="up"
                />
                <StatCard
                    title="New Visitors"
                    subLabel="This Month"
                    value="8"
                    icon="👋"
                    change="-2"
                    trend="down"
                />
            </div>

        </div>
    );
};

export default Dashboard;
