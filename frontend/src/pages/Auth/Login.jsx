import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { authService } from '../../services/authService';
import Button from '../../components/common/Button';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  // 1. Create state hooks to store user inputs
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // 2. The unified asynchronous submit handler
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Post credentials directly to Django
      const tokenData = await authService.login({ username, password });
      
      // tokenData contains { access: "...", refresh: "..." }
      // Save it into your global AuthContext state
      login(tokenData); 
      
      // Route the authenticated user directly into the private dashboard
      navigate('/dashboard');
    } catch (err) {
      console.error("Login Error Details: ", err.response?.data);
      setError(err.response?.data?.detail || 'Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Login</h2>
      
      {error && (
        <p style={{ color: 'var(--error-color)', marginBottom: '15px', fontSize: '14px' }}>
          {error}
        </p>
      )}

      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
      <input 
  type="email"                  // Changed from text to email
  placeholder="Email Address"   // Clearer indicator for the user
  value={username}              // Keeps the variable binding intact
  required
  onChange={(e) => setUsername(e.target.value)}
  style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)' }}
/>
        </div>

        <div>
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)' }}
          />
        </div>

        <Button type="submit" disabled={loading}>
          {loading ? 'Authenticating...' : 'Sign In'}
        </Button>
      </form>

      <p style={{ marginTop: '20px', fontSize: '14px' }}>
        Don't have an account yet? <Link to="/auth/register" style={{ color: 'var(--primary-color)' }}>Register here</Link>
      </p>
    </div>
  );
};

export default Login;