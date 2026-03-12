import React from 'react';

const Card = ({ title, children, actions, style = {} }) => {
  return (
    <div style={{
      backgroundColor: 'var(--color-surface)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-md)',
      padding: 'var(--spacing-3)',
      marginBottom: 'var(--spacing-3)',
      ...style
    }}>
      {(title || actions) && (
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 'var(--spacing-3)',
          borderBottom: '1px solid var(--color-border)',
          paddingBottom: 'var(--spacing-1)'
        }}>
          {title && <h2 style={{ margin: 0 }}>{title}</h2>}
          {actions && <div>{actions}</div>}
        </div>
      )}
      <div>{children}</div>
    </div>
  );
};

export default Card;
