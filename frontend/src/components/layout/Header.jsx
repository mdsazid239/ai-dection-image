import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import Button from '../common/Button';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      padding: '15px 30px', 
      background: '#fff', 
      borderBottom: '1px solid var(--border-color)' 
    }}>
      <div style={{ fontWeight: '500' }}>
        Status: <span style={{ color: 'var(--success-color)' }}>Connected to MySQL</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <span>{user?.email}</span>
        <Button variant="secondary" onClick={logout}>Logout</Button>
      </div>
    </header>
  );
};

// This line fixes the Uncaught SyntaxError
export default Header;