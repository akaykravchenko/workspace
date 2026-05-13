import React from 'react';
import { blogPosts } from '../data/posts';
import BlogCard from '../components/BlogCard';
import SectionTitle from '../components/SectionTitle';

const Tastes = () => {
  const brandColor = '#6b1111';
  const lezzetYazilari = blogPosts.filter(post => post.category === "Lezzetler");

  return (
    <div style={{ backgroundColor: '#fcfcfc', minHeight: '100vh' }}>
      <div style={{ 
        padding: '120px 5% 60px', 
        backgroundColor: '#fff', 
        borderBottom: '1px solid #eee',
        textAlign: 'center' 
      }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: '900', color: '#1a1a1a', marginBottom: '15px' }}>
          Lezzet Durakları
        </h1>
        <p style={{ maxWidth: '700px', margin: '0 auto', color: '#666', fontSize: '1.2rem', lineHeight: '1.6' }}>
          Dünya mutfaklarından keşifler, sokak lezzetleri ve unutulmaz restoran deneyimleri.
          Damak tadımıza güveniyoruz, rotayı lezzete kırıyoruz.
        </p>
      </div>

      <main style={{ maxWidth: '1440px', margin: '0 auto', padding: '60px 5%' }}>
        <SectionTitle>Gastronomi Keşifleri</SectionTitle>

        {lezzetYazilari.length > 0 ? (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(3, 1fr)', // 3'lü yan yana yapı
            gap: '30px' 
          }}>
            {lezzetYazilari.map(post => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div style={{ 
            textAlign: 'center', 
            padding: '100px', 
            background: '#fff', 
            borderRadius: '30px',
            border: '2px dashed #eee' 
          }}>
            <h3 style={{ color: brandColor }}>Mutfak henüz kapalı kanka.</h3>
            <p>posts.js dosyasına "Lezzetler" kategorisinde bir yazı ekleyerek sofrayı kurabilirsin!</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Tastes;