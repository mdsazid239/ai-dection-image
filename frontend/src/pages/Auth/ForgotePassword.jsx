import React from 'react';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Reset Password</h2>
      <p style={{ marginBottom: '15px', color: 'var(--text-light)' }}>
        Enter your email to receive a password reset link linked to your database profile.
      </p>
      <Link to="/auth/login" style={{ color: 'var(--primary-color)', fontSize: '14px' }}>
        Back to Login
      </Link>
    </div>
  );
};

export default ForgotPassword;