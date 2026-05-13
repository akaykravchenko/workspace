import React from 'react';

const Contact = () => {

  const styles = {
    pageWrapper: {
      backgroundColor: '#fff',
      minHeight: '100vh',
      padding: '100px 5%',
      fontFamily: 'sans-serif'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '80px',
      alignItems: 'start'
    },
    title: {
      fontSize: '4.5rem',
      fontWeight: '900',
      lineHeight: '1',
      margin: '0 0 30px 0',
      color: '#6b1111'
    },
    labelSmall: {
      fontSize: '0.75rem',
      letterSpacing: '2px',
      color: '#aaa',
      marginBottom: '10px',
      fontWeight: '700',
      textTransform: 'uppercase'
    },
    linkStyle: {
      fontSize: '1.5rem',
      color: '#1a1a1a',
      textDecoration: 'none',
      fontWeight: '600',
      transition: '0.3s'
    },
    formBox: {
      background: '#fdfcfc',
      padding: '60px',
      borderRadius: '40px',
      border: '1px solid #f0f0f0'
    },
    inputContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
      borderBottom: '1px solid #ddd',
      paddingBottom: '10px',
      marginBottom: '30px'
    },
    minimalLabel: {
      fontSize: '0.8rem',
      fontWeight: '800',
      color: '#6b1111',
      letterSpacing: '1px'
    },
    minimalInput: {
      border: 'none',
      background: 'transparent',
      fontSize: '1.2rem',
      outline: 'none',
      padding: '10px 0',
      color: '#333'
    },
    megaButton: {
      background: '#6b1111',
      color: 'white',
      border: 'none',
      padding: '25px',
      fontSize: '1.1rem',
      fontWeight: '900',
      letterSpacing: '3px',
      borderRadius: '20px',
      cursor: 'pointer',
      marginTop: '20px',
      width: '100%'
    }
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        
        {/* SOL TARAF */}
        <div style={{ position: 'sticky', top: '100px' }}>
          <h1 style={styles.title}>Hadi <br /> Konuşalım.</h1>
          <div style={{ marginTop: '60px' }}>
            <div style={{ marginBottom: '30px' }}>
              <p style={styles.labelSmall}>E-POSTA</p>
              <a href="mailto:akakravchenkoy@gmail.com" style={styles.linkStyle}>akakravchenkoy@gmail.com</a>
            </div>
            <div>
              <p style={styles.labelSmall}>LOKASYON</p>
              <span style={{ fontSize: '1.2rem', fontWeight: '500' }}>Antalya </span>
            </div>
          </div>
        </div>

        {/* SAĞ TARAF */}
        <div style={styles.formBox}>
          <form id="contactForm" name="contactForm">
            
            <div style={styles.inputContainer}>
              <label htmlFor="user_name" style={styles.minimalLabel}>İSMİNİZ NEDİR?</label>
              <input 
                id="user_name" 
                name="user_name" 
                type="text" 
                placeholder="Akay *" 
                style={styles.minimalInput}
                autoComplete="name"
                required 
              />
            </div>

            <div style={styles.inputContainer}>
              <label htmlFor="user_email" style={styles.minimalLabel}>E-POSTA ADRESİNİZ?</label>
              <input 
                id="user_email" 
                name="user_email" 
                type="email" 
                placeholder="mail@example.com *" 
                style={styles.minimalInput}
                autoComplete="email"
                required 
              />
            </div>

            <div style={styles.inputContainer}>
              <label htmlFor="user_message" style={styles.minimalLabel}>MESAJINIZ</label>
              <textarea 
                id="user_message" 
                name="user_message" 
                rows="4" 
                placeholder="Buraya yazın... *" 
                style={styles.minimalInput}
                required
              ></textarea>
            </div>

            <button 
              id="submitBtn" 
              name="submitBtn" 
              type="submit" 
              style={styles.megaButton}
            >
              GÖNDER
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;