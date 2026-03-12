import React from 'react';

const SelectDropdown = ({
  label,
  name,
  value,
  onChange,
  options = [],
  required = false,
  error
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
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        style={{
          padding: '10px 12px',
          borderRadius: 'var(--radius-sm)',
          border: error ? '1px solid var(--color-error)' : '1px solid var(--color-border)',
          backgroundColor: 'var(--color-surface)',
          fontSize: '16px',
          outline: 'none',
          cursor: 'pointer'
        }}
      >
        <option value="" disabled>Select an option</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <span style={{ color: 'var(--color-error)', fontSize: '12px', marginTop: '4px' }}>
          {error}
        </span>
      )}
    </div>
  );
};

export default SelectDropdown;
