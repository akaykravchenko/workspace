import React from 'react';

const Quote = ({ text, author }) => {
  const brandColor = '#6b1111';
  return (
    <div style={{ padding: '100px 0', textAlign: 'center', borderTop: '1px solid #eee', borderBottom: '1px solid #eee', marginBottom: '80px' }}>
      <h3 style={{ color: brandColor, fontSize: '0.9rem', letterSpacing: '4px', fontWeight: '800', marginBottom: '20px' }}>{author}</h3>
      <p style={{ fontSize: '2rem', maxWidth: '800px', margin: '0 auto', color: '#1a1a1a', fontWeight: '300', fontStyle: 'italic', lineHeight: '1.5' }}>
        "{text}"
      </p>
    </div>
  );
};

export default Quote;   