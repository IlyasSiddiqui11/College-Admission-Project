import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  type = 'button', 
  disabled = false, 
  onClick,
  className = '',
  fullWidth = false
}) => {
  const baseStyles = 'px-4 py-2 rounded-md font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 flex items-center justify-center';
  
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    secondary: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
    outline: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-blue-500'
  };

  // Note: Using standard CSS classes because Tailwind might not be fully configured yet
  // but I will map them to the root variables in index.css if needed. 
  // Let's use custom styles for now to ensure they match our theme variables.
  
  const customStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '10px 20px',
    borderRadius: 'var(--radius-sm)',
    fontWeight: '500',
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
    width: fullWidth ? '100%' : 'auto',
    transition: 'background-color 0.2s, transform 0.1s',
    fontSize: '16px'
  };

  const variantStyles = {
    primary: { backgroundColor: 'var(--color-primary)', color: '#fff' },
    secondary: { backgroundColor: 'var(--color-secondary)', color: '#fff' },
    danger: { backgroundColor: 'var(--color-error)', color: '#fff' },
    outline: { backgroundColor: 'transparent', color: 'var(--color-text)', border: '1px solid var(--color-border)' }
  };

  const style = { ...customStyles, ...variantStyles[variant] };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={style}
      className={className}
    >
      {children}
    </button>
  );
};

export default Button;
