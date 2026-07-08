import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside style={{ width: 'var(--sidebar-width)', background: '#1e293b', color: '#fff', padding: '20px' }}>
      <h3 style={{ marginBottom: '20px' }}>App Console</h3>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <Link to="/dashboard" style={{ color: '#cbd5e1' }}>Dashboard</Link>
        <Link to="/profile" style={{ color: '#cbd5e1' }}>Profile</Link>
        <Link to="/chat" style={{ color: '#cbd5e1' }}>Conversations</Link>
      </nav>
    </aside>
  );
};

export default Sidebar;