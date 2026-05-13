import React from 'react';
import { Link } from 'react-router-dom';

const Gallery = ({ mainPost, smallPosts }) => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridAutoRows: '280px', gap: '20px', marginBottom: '100px' }}>
      {/* Büyük Fotoğraf */}
      <div style={{ gridColumn: 'span 2', gridRow: 'span 2', position: 'relative', borderRadius: '30px', overflow: 'hidden' }}>
        <img src={mainPost?.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Main Moment" />
      </div>
      
      {/* Küçük Fotolar */}
      {smallPosts?.map((post, idx) => (
        <div key={idx} style={{ position: 'relative', borderRadius: '30px', overflow: 'hidden', cursor: 'pointer' }}>
          <img src={post.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Gallery" />
          <div 
            style={{ position: 'absolute', inset: 0, background: 'rgba(107, 17, 17, 0.6)', opacity: 0, transition: '0.3s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onMouseEnter={(e) => e.target.style.opacity = 1}
            onMouseLeave={(e) => e.target.style.opacity = 0}
          >
            <Link to={`/blog/${post.id}`} style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold', border: '2px solid #fff', padding: '10px 20px', borderRadius: '12px' }}>GÖZ AT</Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Gallery;