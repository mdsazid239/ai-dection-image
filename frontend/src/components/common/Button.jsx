import React from 'react';

const Button = ({ children, type = 'button', onClick, disabled, variant = 'primary' }) => {
  const buttonStyle = {
    padding: '10px 16px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    backgroundColor: variant === 'primary' ? 'var(--primary-color)' : '#ccc',
    color: '#fff',
    fontWeight: 'bold',
  };

  return (
    <button type={type} onClick={onClick} disabled={disabled} style={buttonStyle}>
      {children}
    </button>
  );
};

export default Button;