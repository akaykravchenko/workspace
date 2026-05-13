const StatBox = ({ label, value }) => (
  <div style={{ 
    flex: 1, padding: '20px', backgroundColor: 'white', 
    borderBottom: '4px solid #6b1111', boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
    textAlign: 'center', borderRadius: '8px'
  }}>
    <h2 style={{ color: '#6b1111', margin: '0' }}>{value}</h2>
    <p style={{ color: '#999', fontSize: '0.8rem', textTransform: 'uppercase' }}>{label}</p>
  </div>
);
export default StatBox;