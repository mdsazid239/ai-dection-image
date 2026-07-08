import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ display: 'flex', justifyContent: 'between', padding: '15px 30px', background: '#fff', borderBottom: '1px solid var(--border-color)' }}>
      <h2>BrandLogo</h2>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: '20px' }}>
        <Link to="/">Home</Link>
        <Link to="/auth/login">Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;