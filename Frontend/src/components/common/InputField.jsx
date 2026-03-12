import React from 'react';

const InputField = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  error,
  readOnly = false
}) => {
  return (
    <div style={{ marginBottom: 'var(--spacing-2)', display: 'flex', flexDirection: 'column' }}>
      {label && (
        <label 
          htmlFor={name}
          style={{ 
            marginBottom: '8px', 
            fontSize: '14px', 
            fontWeight: '500',
            color: 'var(--color-text)'
          }}
        >
          {label} {required && <span style={{ color: 'var(--color-error)' }}>*</span>}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        readOnly={readOnly}
        style={{
          padding: '10px 12px',
          borderRadius: 'var(--radius-sm)',
          border: error ? '1px solid var(--color-error)' : '1px solid var(--color-border)',
          backgroundColor: readOnly ? 'var(--color-background)' : 'var(--color-surface)',
          fontSize: '16px',
          outline: 'none',
          transition: 'border-color 0.2s'
        }}
        onFocus={(e) => !readOnly && (e.target.style.borderColor = 'var(--color-primary)')}
        onBlur={(e) => !readOnly && (e.target.style.borderColor = error ? 'var(--color-error)' : 'var(--color-border)')}
      />
      {error && (
        <span style={{ color: 'var(--color-error)', fontSize: '12px', marginTop: '4px' }}>
          {error}
        </span>
      )}
    </div>
  );
};

export default InputField;
