import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const brandColor = '#6b1111';
  const currentYear = new Date().getFullYear();

  // Saf SVG İkon Kütüphanemiz (Paket indirmeye gerek yok kanka)
  const Icons = {
    Instagram: () => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
    ),
    Twitter: () => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
    ),
    Linkedin: () => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
    ),
    Mail: () => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '10px'}}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
    )
  };

  const linkStyle = {
    display: 'block',
    color: 'rgba(255, 255, 255, 0.7)',
    textDecoration: 'none',
    marginBottom: '15px',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease'
  };

  const handleMouseEnter = (e) => {
    e.target.style.color = '#fff';
    e.target.style.transform = 'translateX(5px)';
  };

  const handleMouseLeave = (e) => {
    e.target.style.color = 'rgba(255, 255, 255, 0.7)';
    e.target.style.transform = 'translateX(0px)';
  };

  const socialIconStyle = {
    color: 'white',
    opacity: 0.7,
    transition: '0.3s',
    display: 'inline-flex',
    alignItems: 'center'
  };

  return (
    <footer style={{ background: brandColor, color: 'white', padding: '100px 10% 40px', marginTop: '100px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '80px' }}>
        
        {/* LOGO VE AÇIKLAMA */}
        <div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '20px', letterSpacing: '-1px' }}>AKAY BLOG</h2>
          <p style={{ opacity: 0.8, lineHeight: '1.7', maxWidth: '400px', fontWeight: '300' }}>
            Dünyayı keşfetme tutkumuzu modern teknolojiyle birleştiriyoruz. Tekerleğin değdiği her yol bir hikaye anlatır.
          </p>
        </div>

        {/* HIZLI LİNKLER */}
        <div>
          <h4 style={{ marginBottom: '30px', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '1.1rem' }}>Keşfet</h4>
          <nav>
            <Link to="/rotalar" style={linkStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Rotalar</Link>
            <Link to="/lezzetler" style={linkStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Lezzetler</Link>
            <Link to="/konaklama" style={linkStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Konaklama</Link>
            <Link to="/hakkımızda" style={linkStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Hakkımızda</Link>
          </nav>
        </div>

        {/* İLETİŞİM VE SOSYAL MEDYA */}
        <div>
          <h4 style={{ marginBottom: '30px', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '1.1rem' }}>Bize Ulaş</h4>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '25px', opacity: 0.9 }}>
            <Icons.Mail /> 
            <a href="mailto:akaykravchenko@gmail.com" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>akaykravchenko@gmail.com</a>
          </div>
          
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" style={socialIconStyle} onMouseEnter={(e) => e.currentTarget.style.opacity = 1} onMouseLeave={(e) => e.currentTarget.style.opacity = 0.7}><Icons.Instagram /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" style={socialIconStyle} onMouseEnter={(e) => e.currentTarget.style.opacity = 1} onMouseLeave={(e) => e.currentTarget.style.opacity = 0.7}><Icons.Twitter /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={socialIconStyle} onMouseEnter={(e) => e.currentTarget.style.opacity = 1} onMouseLeave={(e) => e.currentTarget.style.opacity = 0.7}><Icons.Linkedin /></a>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '80px', paddingTop: '30px', borderTop: '1px solid rgba(255,255,255,0.1)', opacity: 0.5, fontSize: '0.85rem' }}>
        © {currentYear} Akay Blog. Tüm hakları asfaltta saklıdır.
      </div>
    </footer>
  );
};

export default Footer;