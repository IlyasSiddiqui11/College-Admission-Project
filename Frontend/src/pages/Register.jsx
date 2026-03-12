import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import Card from '../components/common/Card';
import InputField from '../components/common/InputField';
import SelectDropdown from '../components/common/SelectDropdown';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';

const Register = () => {
  const [formData, setFormData] = useState({
    enrollmentNo: '',
    name: '',
    email: '',
    password: '',
    year: '',
    branch: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await API.post('/students/register', {
        ...formData,
        enrollmentNo: parseInt(formData.enrollmentNo)
      });
      navigate('/login', { state: { message: 'Registration successful! Please login.' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--spacing-4) 0' }}>
      <Card title="Student Registration" style={{ width: '100%', maxWidth: '500px' }}>
        <Alert message={error} type="error" />
        <form onSubmit={handleSubmit}>
          <InputField
            label="Enrollment No"
            name="enrollmentNo"
            type="number"
            value={formData.enrollmentNo}
            onChange={handleChange}
            required
          />
          <InputField
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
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
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-2)' }}>
            <SelectDropdown
              label="Year"
              name="year"
              value={formData.year}
              onChange={handleChange}
              options={[
                { value: '2nd', label: '2nd Year' },
                { value: '3rd', label: '3rd Year' },
                { value: '4th', label: '4th Year' }
              ]}
              required
            />
            <SelectDropdown
              label="Branch"
              name="branch"
              value={formData.branch}
              onChange={handleChange}
              options={[
                { value: 'CS-IT', label: 'CS-IT' },
                { value: 'COMP', label: 'COMP' },
                { value: 'EXTC', label: 'EXTC' },
                { value: 'MECH', label: 'MECH' }
              ]}
              required
            />
          </div>
          <Button type="submit" fullWidth disabled={loading}>
            {loading ? 'Registering...' : 'Create Account'}
          </Button>
          <p style={{ marginTop: 'var(--spacing-2)', textAlign: 'center', fontSize: '14px' }}>
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </form>
      </Card>
    </div>
  );
};

export default Register;
