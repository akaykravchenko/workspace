import BlogCard from '../components/BlogCard';
import SectionTitle from '../components/SectionTitle';
import { blogPosts } from '../data/posts';

const America = () => {
  const americaPosts = blogPosts.filter(post => post.category === "AMERIKA");

  return (
    <div style={{ padding: '40px 5%', maxWidth: '1440px', margin: '0 auto' }}>
      <SectionTitle>Amerika Keşifleri</SectionTitle>
      
      {americaPosts.length > 0 ? (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
          gap: '40px' 
        }}>
          {americaPosts.map(post => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p>AkayBlog Amerika rotaları yolda...</p>
      )}
    </div>
  );
};

export default America;