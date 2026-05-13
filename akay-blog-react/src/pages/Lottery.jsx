import React, { useEffect } from 'react';
import { blogPosts } from '../data/posts';
import BlogCard from '../components/BlogCard';
import SectionTitle from '../components/SectionTitle';

const Lottery = () => {
  const brandColor = '#6b1111';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const rotaYazilari = blogPosts.filter(post => 
    post.category && post.category.toLowerCase() === "rotalar"
  );

  return (
    <div style={{ backgroundColor: '#fcfcfc', minHeight: '100vh' }}>
      <header style={{ 
        padding: '140px 5% 80px', 
        backgroundColor: '#fff', 
        borderBottom: '1px solid #eee',
        textAlign: 'center' 
      }}>
        <h1 style={{ 
          fontSize: '3.5rem', 
          fontWeight: '900', 
          color: '#1a1a1a', 
          marginBottom: '20px',
          letterSpacing: '-1px' 
        }}>
          Yol Piyangosu: Rotalar
        </h1>
        <p style={{ 
          maxWidth: '800px', 
          margin: '0 auto', 
          color: '#555', 
          fontSize: '1.2rem', 
          lineHeight: '1.8',
          fontWeight: '300'
        }}>
          Her virajda yeni bir ödül, her yolda ayrı bir hikaye. 
          Asfaltın bittiği yerden bulutların üzerine uzanan en iyi sürüş rotalarım.
        </p>
      </header>

      <main style={{ maxWidth: '1440px', margin: '0 auto', padding: '80px 5%' }}>
        <SectionTitle>Keşfedilmeyi Bekleyen Yollar</SectionTitle>

        {rotaYazilari.length > 0 ? (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(3, 1fr)', // 3'lü jilet gibi düzen
            gap: '40px 30px' 
          }}>
            {rotaYazilari.map(post => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div style={{ 
            textAlign: 'center', 
            padding: '120px 20px', 
            background: '#fff', 
            borderRadius: '40px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
            border: '1px solid #eee' 
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🏍️</div>
            <h3 style={{ color: brandColor, fontSize: '1.8rem', fontWeight: '800' }}>
              Henüz bir rota çizilmedi kanka.
            </h3>
            <p style={{ color: '#888', marginTop: '10px' }}>
              posts.js dosyasına "Rotalar" kategorisinde bir yazı ekleyerek gazlayabilirsin!
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Lottery;