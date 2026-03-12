import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import Card from '../components/common/Card';
import InputField from '../components/common/InputField';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.message) {
      setMessage(location.state.message);
    }
  }, [location]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const response = await API.post('/students/login', formData);
      const { token, user, role } = response.data;
      login(user, token, role);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--spacing-4) 0' }}>
      <Card title="Student Login" style={{ width: '100%', maxWidth: '400px' }}>
        <Alert message={message} type="success" />
        <Alert message={error} type="error" />
        <form onSubmit={handleSubmit}>
          <InputField
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <InputField
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <Button type="submit" fullWidth disabled={loading}>
            {loading ? 'Logging in...' : 'Sign In'}
          </Button>
          <p style={{ marginTop: 'var(--spacing-2)', textAlign: 'center', fontSize: '14px' }}>
            New student? <Link to="/register">Register here</Link>
          </p>
          <p style={{ marginTop: 'var(--spacing-1)', textAlign: 'center', fontSize: '12px' }}>
            <Link to="/admin/login" style={{ color: 'var(--color-text-light)' }}>Admin Login</Link>
          </p>
        </form>
      </Card>
    </div>
  );
};

export default Login;
