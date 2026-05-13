import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import BlogCard from '../components/BlogCard';
import StatBox from '../components/StatBox';
import SectionTitle from '../components/SectionTitle';
import Newsletter from '../components/Newsletter';
import FeaturedPost from '../components/FeaturedPost'; 
import Quote from '../components/Quote'; 
import Gallery from '../components/Gallery'; 
import { blogPosts } from '../data/posts';

const Home = () => {
  const brandColor = '#6b1111';

  return (
    <>
      <Hero />
      <main style={{ maxWidth: '1440px', margin: '0 auto', padding: '40px 5%' }}>
        
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px', flexWrap: 'wrap', gap: '30px' }}>
          <div style={{ display: 'flex', gap: '20px' }}>
            <StatBox label="Ülke" value="24" />
            <StatBox label="Makale" value="150" />
            <StatBox label="Takipçi" value="5K" />
          </div>
          
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {['Konaklama', 'Lezzetler', 'Rotalar', 'İpuçları'].map(tag => (
              <Link 
                key={tag} 
                to={`/${tag.toLowerCase().replace('ı', 'i')}`}
                style={{ padding: '8px 18px', borderRadius: '12px', background: '#f0f0f0', color: '#333', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', textDecoration: 'none', transition: '0.3s' }}
                onMouseEnter={(e) => {e.target.style.background = brandColor; e.target.style.color = '#fff'}}
                onMouseLeave={(e) => {e.target.style.background = '#f0f0f0'; e.target.style.color = '#333'}}
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>

        
        <FeaturedPost post={blogPosts[9]} />

        
        <SectionTitle>Önerilen Rotalar</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px', marginBottom: '80px' }}>
          {blogPosts.slice(0, 3).map(post => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        <Quote 
          author="AKAY BLOG SEÇKİSİ" 
          text="En iyi hikayeler pasaportun sayfaları arasında değil, hiç bilmediğin bir dilde edilen o içten sohbette saklıdır. "
        />

        <SectionTitle>Anlar & Anılar</SectionTitle>
        <Gallery mainPost={blogPosts[1]} smallPosts={blogPosts.slice(4, 8)} />

        <Newsletter title="Bültene Katıl">
          <p>Yeni mahzenler ve gizli rotalar e-postana gelsin.</p>
        </Newsletter>

      </main>
    </>
  );
};

export default Home;