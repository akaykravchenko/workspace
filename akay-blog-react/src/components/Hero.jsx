const Hero = () => {
  return (
    <header style={{ 
      padding: '120px 10%', background: '#6b1111', color: 'white',
      backgroundImage: 'radial-gradient(circle at center, #8a1a1a 0%, #6b1111 100%)'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '4.5rem', marginBottom: '20px', fontWeight: '900' }}>Kültür & Kaşif</h1>
        <p style={{ fontSize: '1.2rem', maxWidth: '650px', opacity: 0.9, lineHeight: '1.7' }}>
          2012'den beri dünyanın gizli köşelerinden bildiriyoruz.
        </p>
      </div>
    </header>
  );
};

export default Hero;