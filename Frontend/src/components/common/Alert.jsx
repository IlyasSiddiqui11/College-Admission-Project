import React from 'react';

const Alert = ({ message, type = 'success', onClose }) => {
  if (!message) return null;

  const styles = {
    success: { backgroundColor: '#D4EDDA', color: '#155724', borderColor: '#C3E6CB' },
    error: { backgroundColor: '#F8D7DA', color: '#721C24', borderColor: '#F5C6CB' },
    info: { backgroundColor: '#D1ECF1', color: '#0C5460', borderColor: '#BEE5EB' }
  };

  const currentStyle = styles[type] || styles.success;

  return (
    <div style={{
      padding: '12px 16px',
      borderRadius: 'var(--radius-sm)',
      marginBottom: 'var(--spacing-2)',
      border: `1px solid ${currentStyle.borderColor}`,
      backgroundColor: currentStyle.backgroundColor,
      color: currentStyle.color,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '14px'
    }}>
      <span>{message}</span>
      {onClose && (
        <button 
          onClick={onClose} 
          style={{ 
            background: 'none', 
            border: 'none', 
            color: 'inherit', 
            cursor: 'pointer',
            fontSize: '18px',
            lineHeight: 1
          }}
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default Alert;
