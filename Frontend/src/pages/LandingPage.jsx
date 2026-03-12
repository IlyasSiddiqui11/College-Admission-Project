import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

const LandingPage = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--spacing-4) 0',
      textAlign: 'center',
      backgroundColor: 'var(--color-surface)',
      minHeight: '70vh',
      margin: 'var(--spacing-3)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-sm)'
    }}>
      <h1 style={{ fontSize: '48px', color: 'var(--color-primary)', marginBottom: 'var(--spacing-2)' }}>
        Your Future Starts Here
      </h1>
      <p style={{ fontSize: '20px', color: 'var(--color-text-light)', maxWidth: '600px', marginBottom: 'var(--spacing-4)' }}>
        Streamline your college admission process with our modern management system. 
        Apply in minutes, track your status in real-time, and get notifications directly.
      </p>
      
      <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
        <Link to="/register">
          <Button variant="primary">Get Started</Button>
        </Link>
        <Link to="/login">
          <Button variant="outline">Sign In</Button>
        </Link>
      </div>

      <div style={{ marginTop: 'var(--spacing-4)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-3)', width: '100%', maxWidth: '900px', padding: '0 var(--spacing-3)' }}>
        <div style={{ padding: 'var(--spacing-2)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
          <h3 style={{ color: 'var(--color-primary)' }}>Easy Registration</h3>
          <p style={{ fontSize: '14px' }}>Quick one-time registration with your enrollment details.</p>
        </div>
        <div style={{ padding: 'var(--spacing-2)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
          <h3 style={{ color: 'var(--color-primary)' }}>Direct Application</h3>
          <p style={{ fontSize: '14px' }}>Submit your documents and select your branch with ease.</p>
        </div>
        <div style={{ padding: 'var(--spacing-2)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
          <h3 style={{ color: 'var(--color-primary)' }}>Live Updates</h3>
          <p style={{ fontSize: '14px' }}>Get immediate feedback on your application status.</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
