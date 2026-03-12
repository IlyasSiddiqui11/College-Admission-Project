import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import Card from '../components/common/Card';
import InputField from '../components/common/InputField';
import SelectDropdown from '../components/common/SelectDropdown';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';

const StudentProfile = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    phone: '',
    dob: '',
    gender: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    parentName: '',
    parentContact: ''
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get(`/students/${user.enrollmentNo}`);
        const data = response.data;
        setFormData({
          phone: data.phone || '',
          dob: data.dob || '',
          gender: data.gender || '',
          address: data.address || '',
          city: data.city || '',
          state: data.state || '',
          pincode: data.pincode || '',
          parentName: data.parentName || '',
          parentContact: data.parentContact || ''
        });
      } catch (err) {
        setError('Failed to fetch profile details.');
      } finally {
        setFetching(false);
      }
    };

    if (user) fetchProfile();
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      await API.post(`/students/${user.enrollmentNo}/details`, formData);
      setMessage('Profile updated successfully!');
      window.scrollTo(0, 0);
    } catch (err) {
      setError('Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="container">Loading profile...</div>;

  return (
    <div className="container" style={{ paddingTop: 'var(--spacing-3)', paddingBottom: 'var(--spacing-4)' }}>
      <h1>My Profile</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-3)' }}>
        <Card title="Enrollment Info">
          <InputField label="Enrollment No" value={user?.enrollmentNo} readOnly />
          <InputField label="Name" value={user?.name} readOnly />
          <InputField label="Email" value={user?.email} readOnly />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-2)' }}>
            <InputField label="Year" value={user?.year} readOnly />
            <InputField label="Branch" value={user?.branch} readOnly />
          </div>
        </Card>

        <Card title="Personal Details">
          <Alert message={message} type="success" />
          <Alert message={error} type="error" />
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-2)' }}>
              <InputField
                label="Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <InputField
                label="Date of Birth"
                name="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange}
                required
              />
            </div>
            <SelectDropdown
              label="Gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              options={[
                { value: 'Male', label: 'Male' },
                { value: 'Female', label: 'Female' },
                { value: 'Other', label: 'Other' }
              ]}
              required
            />
            <InputField
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-2)' }}>
              <InputField
                label="City"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
              />
              <InputField
                label="State"
                name="state"
                value={formData.state}
                onChange={handleChange}
                required
              />
            </div>
            <InputField
              label="Pincode"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              required
            />
            <hr style={{ margin: 'var(--spacing-2) 0', border: 'none', borderTop: '1px solid var(--color-border)' }} />
            <h3 style={{ fontSize: '16px' }}>Parent/Guardian Details</h3>
            <InputField
              label="Parent Name"
              name="parentName"
              value={formData.parentName}
              onChange={handleChange}
              required
            />
            <InputField
              label="Parent Contact"
              name="parentContact"
              value={formData.parentContact}
              onChange={handleChange}
              required
            />
            <Button type="submit" fullWidth disabled={loading}>
              {loading ? 'Saving...' : 'Save Profile'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default StudentProfile;
