import React, { useState, useEffect } from 'react';
import API from '../services/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';

const AdminDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('ALL');

  const stats = {
    total: applications.length,
    pending: applications.filter(a => a.status === 'PENDING').length,
    approved: applications.filter(a => a.status === 'APPROVED').length,
    rejected: applications.filter(a => a.status === 'REJECTED').length
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const response = await API.get('/admin/applications');
      setApplications(response.data);
    } catch (err) {
      setError('Failed to fetch applications.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (appId, newStatus) => {
    if (!window.confirm(`Are you sure you want to ${newStatus.toLowerCase()} this application?`)) return;

    try {
      await API.put(`/admin/applications/${appId}`, { status: newStatus });
      fetchApplications(); // Refresh list
    } catch (err) {
      alert('Failed to update status.');
    }
  };

  const filteredApps = applications.filter(app => 
    filter === 'ALL' ? true : app.status === filter
  );

  return (
    <div className="container" style={{ paddingTop: 'var(--spacing-3)', paddingBottom: 'var(--spacing-4)' }}>
      <h1 style={{ marginBottom: 'var(--spacing-3)' }}>Admin Dashboard</h1>

      {/* Stats Overview */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: 'var(--spacing-2)',
        marginBottom: 'var(--spacing-4)'
      }}>
        <div style={{ backgroundColor: 'var(--color-surface)', padding: '16px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
          <div style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>Total</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.total}</div>
        </div>
        <div style={{ backgroundColor: '#FFF3CD', padding: '16px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
          <div style={{ fontSize: '14px', color: '#856404' }}>Pending</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.pending}</div>
        </div>
        <div style={{ backgroundColor: '#D4EDDA', padding: '16px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
          <div style={{ fontSize: '14px', color: '#155724' }}>Approved</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.approved}</div>
        </div>
        <div style={{ backgroundColor: '#F8D7DA', padding: '16px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
          <div style={{ fontSize: '14px', color: '#721C24' }}>Rejected</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.rejected}</div>
        </div>
      </div>

      <Card title="Applications Management">
        <div style={{ marginBottom: 'var(--spacing-3)', display: 'flex', gap: 'var(--spacing-2)' }}>
          {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '6px 16px',
                borderRadius: '20px',
                border: '1px solid var(--color-border)',
                backgroundColor: filter === f ? 'var(--color-primary)' : 'transparent',
                color: filter === f ? '#fff' : 'var(--color-text)',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <Alert message={error} type="error" />
        
        {loading ? (
          <p>Loading applications...</p>
        ) : filteredApps.length > 0 ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                  <th style={{ padding: '12px' }}>ID</th>
                  <th style={{ padding: '12px' }}>Student</th>
                  <th style={{ padding: '12px' }}>Year</th>
                  <th style={{ padding: '12px' }}>Applied At</th>
                  <th style={{ padding: '12px' }}>Doc</th>
                  <th style={{ padding: '12px' }}>Status</th>
                  <th style={{ padding: '12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApps.map(app => (
                  <tr key={app.applicationId} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '12px' }}>#{app.applicationId}</td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ fontWeight: '500' }}>{app.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--color-text-light)' }}>{app.enrollmentNo}</div>
                    </td>
                    <td style={{ padding: '12px' }}>{app.appliedYear}</td>
                    <td style={{ padding: '12px' }}>{new Date(app.appliedAt).toLocaleDateString()}</td>
                    <td style={{ padding: '12px' }}>
                      {app.documentPath ? (
                        <Button 
                          variant="outline" 
                          onClick={() => {
                            const fileName = app.documentPath.split(/[\\/]/).pop();
                            window.open(`http://localhost:8080/api/files/${encodeURIComponent(fileName)}`, '_blank');
                          }}
                          style={{ padding: '4px 8px', fontSize: '11px', minWidth: '70px' }}
                        >
                          View Doc
                        </Button>
                      ) : (
                        <span style={{ color: 'var(--color-text-light)' }}>-</span>
                      )}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ 
                        padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold',
                        backgroundColor: app.status === 'APPROVED' ? '#D4EDDA' : app.status === 'REJECTED' ? '#F8D7DA' : '#FFF3CD',
                        color: app.status === 'APPROVED' ? '#155724' : app.status === 'REJECTED' ? '#721C24' : '#856404'
                      }}>
                        {app.status}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {app.status === 'PENDING' && (
                          <>
                            <Button variant="secondary" onClick={() => handleStatusUpdate(app.applicationId, 'APPROVED')} style={{ padding: '4px 8px', fontSize: '12px' }}>Approve</Button>
                            <Button variant="danger" onClick={() => handleStatusUpdate(app.applicationId, 'REJECTED')} style={{ padding: '4px 8px', fontSize: '12px' }}>Reject</Button>
                          </>
                        )}
                        {app.status !== 'PENDING' && (
                          <span style={{ fontSize: '12px', color: 'var(--color-text-light)' }}>Reviewed at {new Date(app.reviewedAt).toLocaleDateString()}</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ textAlign: 'center', padding: 'var(--spacing-3)', color: 'var(--color-text-light)' }}>No applications found matching this filter.</p>
        )}
      </Card>
    </div>
  );
};

export default AdminDashboard;
