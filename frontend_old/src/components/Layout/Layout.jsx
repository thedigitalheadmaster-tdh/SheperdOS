import React from 'react';
import { CURRENT_USER } from '../../data/mockData';

const Sidebar = ({ activePage, onNavigate }) => {
    const links = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'members', label: 'Members', icon: '👥' },
        { id: 'services', label: 'Services', icon: '📅' },
        { id: 'giving', label: 'Giving', icon: '💰' },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <span style={{ fontSize: '1.5rem' }}>🛡️</span>
                <span>ShepherdOS</span>
            </div>
            <nav className="nav-links">
                {links.map((link) => (
                    <a
                        key={link.id}
                        href="#"
                        className={`nav-item ${activePage === link.id ? 'active' : ''}`}
                        onClick={(e) => {
                            e.preventDefault();
                            onNavigate(link.id);
                        }}
                    >
                        <span>{link.icon}</span>
                        {link.label}
                    </a>
                ))}
            </nav>

            <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
                <div className="card" style={{ padding: '1rem', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)', border: '1px solid var(--border-highlight)' }}>
                    <h4 style={{ fontSize: '0.875rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Need Help?</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Check our documentation for guides.</p>
                    <button className="btn btn-outline" style={{ width: '100%', fontSize: '0.75rem', padding: '0.5rem' }}>Docs</button>
                </div>
            </div>
        </aside>
    );
};

const TopBar = ({ title }) => {
    return (
        <header className="header">
            <div>
                <h1 className="page-title">{title}</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                    Welcome back, {CURRENT_USER.name}
                </p>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ position: 'relative' }}>
                    <input
                        type="text"
                        placeholder="Search..."
                        className="input"
                        style={{ paddingLeft: '2.5rem', width: '250px', borderRadius: 'var(--radius-full)' }}
                    />
                    <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>🔍</span>
                </div>

                <div className="user-profile">
                    <div className="avatar">
                        {CURRENT_USER.name.charAt(0)}
                    </div>
                    <div style={{ lineHeight: 1.2 }}>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{CURRENT_USER.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--success)' }}>Online</div>
                    </div>
                    <span style={{ opacity: 0.5, fontSize: '0.75rem' }}>▼</span>
                </div>
            </div>
        </header>
    );
};

const Layout = ({ children, activePage, onNavigate, title }) => {
    return (
        <div className="app-layout">
            <Sidebar activePage={activePage} onNavigate={onNavigate} />
            <main className="main-content">
                <TopBar title={title} />
                {children}
            </main>
        </div>
    );
};

export default Layout;
