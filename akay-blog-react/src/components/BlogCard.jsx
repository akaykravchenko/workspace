import React from 'react';
import { Link } from 'react-router-dom'; 
import { Badge, Avatar } from './UIComponents';

const BlogCard = ({ post }) => {
  const readMoreStyle = {
    display: 'inline-block',
    marginTop: '15px',
    padding: '8px 16px',
    backgroundColor: '#6b1111',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '8px',
    fontSize: '0.85rem',
    fontWeight: 'bold',
    transition: '0.3s ease'
  };

  return (
    <div style={{
      background: '#fff', borderRadius: '12px', overflow: 'hidden',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)', border: '1px solid #eee',
      height: '100%', // Kartların aynı boyda olması için
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{ position: 'relative' }}>
        <img src={post.image} alt={post.title} style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', top: '15px', right: '15px' }}>
          <Badge>{post.category}</Badge>
        </div>
      </div>
      
      <div style={{ padding: '25px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h3 style={{ color: '#6b1111', marginBottom: '15px' }}>{post.title}</h3>
        <p style={{ color: '#555', fontSize: '0.95rem', lineHeight: '1.6', flexGrow: 1 }}>
          {post.summary}
        </p>
        
        <div style={{ marginBottom: '10px' }}>
          <Link 
            to={`/blog/${post.id}`} 
            style={readMoreStyle}
            onMouseEnter={(e) => e.target.style.opacity = '0.8'}
            onMouseLeave={(e) => e.target.style.opacity = '1'}
          >
            Devamını Oku
          </Link>
        </div>
        
        <div style={{ 
          marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #f0f0f0',
          display: 'flex', alignItems: 'center', gap: '12px' 
        }}>
          <Avatar src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXGvmFg3rutjKOQeJBF5EdtRh0uPeeg1KTUQ&s" alt="Yazar" />
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>{post.author}</div>
            <div style={{ fontSize: '0.75rem', color: '#999' }}>{post.date}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;