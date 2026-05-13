import BlogCard from '../components/BlogCard';
import SectionTitle from '../components/SectionTitle';
import { blogPosts } from '../data/posts';

const Avrupa = () => {
  // Sadece Avrupa kategorisindeki yazıları filtreliyoruz
  const avrupaPosts = blogPosts.filter(post => post.category === "AVRUPA");

  return (
    <div style={{ padding: '40px 5%', maxWidth: '1440px', margin: '0 auto' }}>
      <SectionTitle>Avrupa Serüvenleri</SectionTitle>
      
      {avrupaPosts.length > 0 ? (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
          gap: '40px' 
        }}>
          {avrupaPosts.map(post => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p>akayblog sunar</p>
      )}
    </div>
  );
};

export default Avrupa;