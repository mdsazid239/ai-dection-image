import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>404 - Page Not Found</h1>
      <Link to="/" style={{ color: 'var(--primary-color)' }}>Go Back Home</Link>
    </div>
  );
};

export default NotFound;