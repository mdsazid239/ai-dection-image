import React from 'react';
import { useAuth } from '../../hooks/useAuth';

const Dashboard = () => {
  const { user } = useAuth();
  return (
    <div>
      <h1>Protected Dashboard Matrix</h1>
      <p>Welcome back, <strong>{user?.name}</strong>!</p>
    </div>
  );
};

export default Dashboard;