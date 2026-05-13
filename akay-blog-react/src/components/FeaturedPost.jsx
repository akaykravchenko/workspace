import React from 'react';
import { Link } from 'react-router-dom';

const FeaturedPost = ({ post }) => {
  const brandColor = '#6b1111';
  
  if (!post) return null;

  return (
    <Link to={`/blog/${post.id}`} style={{ textDecoration: 'none' }}>
      <div style={{ marginBottom: '80px', borderRadius: '30px', overflow: 'hidden', position: 'relative', height: '550px', boxShadow: '0 25px 50px rgba(0,0,0,0.1)' }}>
        <img src={post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.9))', padding: '50px', color: '#fff' }}>
          <span style={{ background: brandColor, padding: '5px 12px', borderRadius: '5px', fontSize: '0.75rem', fontWeight: 'bold' }}>ÖNE ÇIKAN DURAK</span>
          <h2 style={{ fontSize: '3rem', margin: '15px 0', fontWeight: '900' }}>{post.title}</h2>
          <p style={{ opacity: 0.9, maxWidth: '600px', fontSize: '1.2rem', lineHeight: '1.6' }}>{post.summary}</p>
        </div>
      </div>
    </Link>
  );
};

export default FeaturedPost;