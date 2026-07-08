import React from 'react';

const Footer = () => {
  return (
    <footer style={{ textAlign: 'center', padding: '20px', background: '#fff' }}>
      <p>&copy; {new Date().getFullYear()} AI Detection App</p>
    </footer>
  );
};

// Make sure this exact line exists!
export default Footer;