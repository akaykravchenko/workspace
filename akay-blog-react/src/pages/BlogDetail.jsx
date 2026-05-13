import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/posts'; 

const BlogDetail = () => {
  const { id } = useParams();

  // Sayfa açıldığında en tepeye gitmesi için
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // ID eşleştirmesi
  const post = blogPosts.find((p) => String(p.id) === String(id));

  if (!post) {
    return (
      <div style={{ padding: '100px', textAlign: 'center' }}>
        <h2>Yazı bulunamadı kanka!</h2>
        <Link to="/">Ana Sayfaya Dön</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '100px 5%', maxWidth: '900px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      {/* Geri Dön */}
      <Link to="/" style={{ color: '#6b1111', textDecoration: 'none', fontWeight: 'bold' }}>
        ← TÜM BLOGLAR
      </Link>

      <h1 style={{ fontSize: '3.5rem', marginTop: '20px', color: '#1a1a1a', fontWeight: '900' }}>{post.title}</h1>
      
      <div style={{ display: 'flex', gap: '15px', color: '#888', marginBottom: '30px', fontSize: '0.9rem' }}>
        <span>{post.date}</span>
        <span>•</span>
        <span>{post.category}</span>
        <span>•</span>
        <span>{post.readTime} okuma</span>
      </div>
      
      <img 
        src={post.image} 
        alt={post.title} 
        style={{ width: '100%', borderRadius: '30px', marginBottom: '40px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} 
      />

      {/* Yazı İçeriği */}
      <div style={{ lineHeight: '1.8', fontSize: '1.25rem', color: '#333' }}>
        
        {/* Özet (Summary) */}
        <p style={{ fontWeight: 'bold', fontSize: '1.4rem', color: '#6b1111', marginBottom: '30px' }}>
          {post.summary}
        </p>

        {/* ASIL İÇERİK (CONTENT)  */}
        <div style={{ 
          whiteSpace: 'pre-line', 
          marginTop: '20px' 
        }}>
          {post.content ? (
            post.content
          ) : (
            <p style={{ color: '#999', fontStyle: 'italic' }}>
              Bu yazının detaylı içeriği henüz eklenmedi, ama yakında burada olacak! Takipte kalın.
            </p>    
          )}
        </div>
        
      </div>
    </div>
  );
};

export default BlogDetail;