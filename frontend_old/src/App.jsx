
import React, { useState } from 'react';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import Members from './pages/Members';
import Services from './pages/Services';
import Giving from './pages/Giving';
import { STATS, MEMBERS, DONATIONS, EVENTS } from './data/mockData';

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  // We rely on the components themselves to fetch/manage their specific data (mocked)
  // For the Dashboard, we can perform some high-level aggregations here or use the mock STATS.

  // Calculate dynamic stats where possible, fallback to STATS for others
  const currentStats = {
    totalMembers: MEMBERS.length,
    newMembersThisMonth: MEMBERS.filter(m => {
      const d = new Date(m.created_at);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length,
    attendanceThisWeek: STATS.attendanceThisWeek, // Use pre-calculated mock stat for complex aggregation
    totalGivingThisMonth: DONATIONS.reduce((acc, curr) => acc + Number(curr.amount), 0)
  };

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard stats={currentStats} />;
      case 'members':
        return <Members />;
      case 'services':
        return <Services />;
      case 'giving':
        return <Giving />;
      default:
        return <Dashboard stats={currentStats} />;
    }
  };

  const getTitle = () => {
    switch (activePage) {
      case 'dashboard': return 'Dashboard';
      case 'members': return 'Members';
      case 'services': return 'Services';
      case 'giving': return 'Giving';
      default: return 'Dashboard';
    }
  };

  return (
    <Layout
      activePage={activePage}
      onNavigate={setActivePage}
      title={getTitle()}
    >
      {renderContent()}
    </Layout>
  );
}

export default App;
