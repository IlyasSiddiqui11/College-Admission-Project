import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import Card from '../components/common/Card';
import SelectDropdown from '../components/common/SelectDropdown';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';
import InputField from '../components/common/InputField';

const AdmissionForm = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    appliedYear: '',
    file: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    if (e.target.name === 'file') {
      setFormData({ ...formData, file: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // 1. Upload file if exists
      let filePath = '';
      if (formData.file) {
        const fileData = new FormData();
        fileData.append('file', formData.file);
        const uploadRes = await API.post('/applications/upload', fileData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        filePath = uploadRes.data.filePath;
      }

      // 2. Submit application
      await API.post('/applications/apply', {
        enrollmentNo: user.enrollmentNo,
        appliedYear: formData.appliedYear,
        documentPath: filePath
      });

      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: 'var(--spacing-3)', display: 'flex', justifyContent: 'center' }}>
      <Card title="Admission Application" style={{ width: '100%', maxWidth: '600px' }}>
        <p style={{ marginBottom: 'var(--spacing-3)', color: 'var(--color-text-light)' }}>
          Please select the year you are applying for and upload necessary documents (marksheet/ID).
        </p>
        <Alert message={error} type="error" />
        <form onSubmit={handleSubmit}>
          <SelectDropdown
            label="Applying For Year"
            name="appliedYear"
            value={formData.appliedYear}
            onChange={handleChange}
            options={[
              { value: '2nd', label: '2nd Year (Lateral Entry)' },
              { value: '3rd', label: '3rd Year' },
              { value: '4th', label: '4th Year' }
            ]}
            required
          />
          
          <div style={{ marginBottom: 'var(--spacing-3)' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
              Upload Supporting Documents (PDF/JPG)
            </label>
            <input 
              type="file" 
              name="file"
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '14px'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: 'var(--spacing-2)', marginTop: 'var(--spacing-3)' }}>
            <Button type="submit" fullWidth disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Application'}
            </Button>
            <Button variant="outline" fullWidth onClick={() => navigate('/dashboard')} disabled={loading}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default AdmissionForm;
