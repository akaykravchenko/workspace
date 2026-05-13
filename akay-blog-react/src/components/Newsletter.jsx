const Newsletter = ({ title, children }) => (
  <div style={{ 
    backgroundColor: '#6b1111', color: 'white', padding: '60px', 
    borderRadius: '20px', textAlign: 'center', margin: '60px 0' 
  }}>
    <h2>{title}</h2>
    <div style={{ marginBottom: '25px', opacity: 0.9 }}>{children}</div>
    <input placeholder="E-posta" style={{ padding: '12px', borderRadius: '5px', border: 'none' }} />
    <button style={{ marginLeft: '10px', padding: '12px 25px', cursor: 'pointer' }}>Katıl</button>
  </div>
);
export default Newsletter;