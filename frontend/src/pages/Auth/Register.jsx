import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../../services/authService';
import Button from '../../components/common/Button';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(false);

    try {
      // Sends payload safely over to your newly configured Django register view
      await authService.register(formData);
      navigate('/auth/login'); 
    } catch (err) {
      console.error("Full Registration Error payload:", err.response?.data);
      
      // Grabs detailed responses from Django if validation rules fail (e.g., password criteria)
      if (err.response?.data) {
        setError(JSON.stringify(err.response.data));
      } else {
        setError('Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Create Account</h2>
      
      {error && (
        <p style={{ color: 'var(--error-color)', marginBottom: '15px', fontSize: '13px', wordBreak: 'break-word' }}>
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="text" 
          placeholder="Username" 
          value={formData.username}
          required
          onChange={e => setFormData({...formData, username: e.target.value})}
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)' }}
        />
        <input 
          type="email" 
          placeholder="Email Address" 
          value={formData.email}
          required
          onChange={e => setFormData({...formData, email: e.target.value})}
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)' }}
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={formData.password}
          required
          onChange={e => setFormData({...formData, password: e.target.value})}
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)' }}
        />
        
        <Button type="submit" disabled={loading}>
          {loading ? 'Creating Profile...' : 'Sign Up'}
        </Button>
      </form>
      
      <p style={{ marginTop: '20px', fontSize: '14px' }}>
        Already have an account? <Link to="/auth/login" style={{ color: 'var(--primary-color)' }}>Login</Link>
      </p>
    </div>
  );
};

export default Register;