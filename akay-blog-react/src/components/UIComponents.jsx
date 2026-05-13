
export const Badge = ({ children, color = '#6b1111' }) => (
  <span style={{
    backgroundColor: color,
    color: 'white',
    padding: '4px 12px',
    borderRadius: '50px',
    fontSize: '0.7rem',
    fontWeight: 'bold'
  }}>
    {children} 
  </span>

);


export const Avatar = ({ src, alt, size = 40 }) => (
  <img 
    src={src} 
    alt={alt} 
    style={{
      width: size, height: size, borderRadius: '50%', 
      border: '2px solid #6b1111', objectFit: 'cover'
    }} 
  />
);

export const Alert = ({ message, type = 'info' }) => {
  const colors = { info: '#0b1fff', warning: '#f39c12' };
  return (
    <div style={{
      padding: '15px', margin: '20px 0', borderRadius: '8px',
      backgroundColor: `${colors[type]}22`, borderLeft: `5px solid ${colors[type]}`,
      color: colors[type], fontWeight: 'bold'
    }}>
      {message}
    </div>
  );
};