import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import Card from '../components/common/Card';
import InputField from '../components/common/InputField';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';

const AdminLogin = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await API.post('/admin/login', formData);
      const { token, user, role } = response.data;
      login(user, token, role);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Admin login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--spacing-4) 0' }}>
      <Card title="Admin Portal Login" style={{ width: '100%', maxWidth: '400px' }}>
        <Alert message={error} type="error" />
        <form onSubmit={handleSubmit}>
          <InputField
            label="Admin Email"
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
          <Button type="submit" fullWidth disabled={loading} variant="primary">
            {loading ? 'Authenticating...' : 'Login as Admin'}
          </Button>
          <div style={{ textAlign: 'center', marginTop: 'var(--spacing-2)' }}>
            <Link to="/login" style={{ fontSize: '14px' }}>Back to Student Login</Link>
          </div>
        </form>
      </Card>
    </div>
  );
};

// Internal helper to avoid import error if Link is used
import { Link } from 'react-router-dom';

export default AdminLogin;
