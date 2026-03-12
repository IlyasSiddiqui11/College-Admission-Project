import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ user, onLogout, isAdmin = false }) => {
  const navigate = useNavigate();

  return (
    <nav style={{
      backgroundColor: 'var(--color-surface)',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 var(--spacing-4)',
      boxShadow: 'var(--shadow-sm)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
        <Link to="/" style={{ 
          fontSize: '20px', 
          fontWeight: 'bold', 
          color: 'var(--color-primary)',
          display: 'flex',
          alignItems: 'center'
        }}>
          🎓 College Admission
        </Link>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
        {user ? (
          <>
            <span style={{ color: 'var(--color-text-light)', fontSize: '14px' }}>
              Welcome, <strong>{user.name}</strong>
            </span>
            <button 
              onClick={onLogout}
              style={{
                backgroundColor: 'transparent',
                border: '1px solid var(--color-error)',
                color: 'var(--color-error)',
                padding: '6px 12px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '14px',
                fontWeight: '500',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = 'var(--color-error)';
                e.target.style.color = '#fff';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = 'var(--color-error)';
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ fontSize: '14px', fontWeight: '500' }}>Login</Link>
            <Link to="/register" style={{ 
              backgroundColor: 'var(--color-primary)', 
              color: '#fff',
              padding: '8px 16px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '14px',
              fontWeight: '500'
            }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
