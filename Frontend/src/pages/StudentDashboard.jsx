import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await API.get(`/applications/student/${user.enrollmentNo}`);
        setApplications(response.data);
      } catch (err) {
        setError('Failed to fetch applications.');
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchApplications();
  }, [user]);

  return (
    <div className="container" style={{ paddingTop: 'var(--spacing-3)' }}>
      <div style={{ marginBottom: 'var(--spacing-4)' }}>
        <h1 style={{ marginBottom: '8px' }}>Dashboard</h1>
        <p style={{ color: 'var(--color-text-light)' }}>
          Welcome back, {user?.name}. You are currently enrolled as {user?.year} in {user?.branch}.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-3)' }}>
        <Card title="Quick Actions">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
            <Link to="/apply" style={{ width: '100%' }}>
              <Button variant="primary" fullWidth>New Admission Application</Button>
            </Link>
            <Link to="/profile" style={{ width: '100%' }}>
              <Button variant="outline" fullWidth>Edit Personal Profile</Button>
            </Link>
          </div>
        </Card>

        <Card title="Application Status">
          <Alert message={error} type="error" />
          {loading ? (
            <p>Loading applications...</p>
          ) : applications.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
              {applications.map(app => (
                <div key={app.applicationId} style={{ 
                  padding: '12px', 
                  border: '1px solid var(--color-border)', 
                  borderRadius: 'var(--radius-sm)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontWeight: '500' }}>Year: {app.appliedYear}</div>
                    <div style={{ fontSize: '12px', color: 'var(--color-text-light)' }}>
                      Submitted: {new Date(app.appliedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div style={{ 
                    padding: '4px 8px', 
                    borderRadius: '4px', 
                    fontSize: '12px', 
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    backgroundColor: app.status === 'APPROVED' ? '#D4EDDA' : app.status === 'REJECTED' ? '#F8D7DA' : '#FFF3CD',
                    color: app.status === 'APPROVED' ? '#155724' : app.status === 'REJECTED' ? '#721C24' : '#856404'
                  }}>
                    {app.status}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: 'var(--spacing-2)', color: 'var(--color-text-light)' }}>
              <p>No applications submitted yet.</p>
              <Link to="/apply" style={{ fontSize: '14px', marginTop: '8px', display: 'inline-block' }}>
                Apply for next year admission &rarr;
              </Link>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default StudentDashboard;
