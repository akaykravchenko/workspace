import React from 'react';

import { blogPosts } from '../data/posts';

import BlogCard from '../components/BlogCard';

import SectionTitle from '../components/SectionTitle';



const Booking = () => {

  const brandColor = '#6b1111';



  const konaklamaYazilari = blogPosts.filter(post => post.category === "Konaklama");



  return (

    <div style={{ backgroundColor: '#fcfcfc', minHeight: '100vh' }}>


      <div style={{

        padding: '120px 5% 60px',

        backgroundColor: '#fff',

        borderBottom: '1px solid #eee',

        textAlign: 'center'

      }}>

        <h1 style={{ fontSize: '3.5rem', fontWeight: '900', color: '#1a1a1a', marginBottom: '15px' }}>

          Konaklama Rehberi

        </h1>

        <p style={{ maxWidth: '700px', margin: '0 auto', color: '#666', fontSize: '1.2rem', lineHeight: '1.6' }}>

          Gezilerimde deneyimlediğim en iyi oteller, butik konaklama alanları ve gizli kalmış evler.

          Rahat bir uykunun ve benzersiz manzaraların peşindeyiz.

        </p>

      </div>



      <main style={{ maxWidth: '1440px', margin: '0 auto', padding: '60px 5%' }}>

        <SectionTitle>Öne Çıkan Konaklamalar</SectionTitle>



        {konaklamaYazilari.length > 0 ? (

          <div style={{

            display: 'grid',

            gridTemplateColumns: 'repeat(3, 1fr)', 
            gap: '30px'

          }}>

            {konaklamaYazilari.map(post => (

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

            <h3 style={{ color: brandColor }}>Henüz burada bir deneyim paylaşılmadı kanka.</h3>

            <p>posts.js dosyasına "Konaklama" kategorisinde bir yazı ekleyerek başlayabilirsin!</p>

          </div>

        )}

      </main>

    </div>

  );

};



export default Booking; 