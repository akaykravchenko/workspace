import BlogCard from '../components/BlogCard';
import SectionTitle from '../components/SectionTitle';
import { blogPosts } from '../data/posts';

const Afrika = () => {
  const afrikaPosts = blogPosts.filter(post => post.category === "AFRIKA");

  return (
    <div style={{ padding: '40px 5%', maxWidth: '1440px', margin: '0 auto' }}>
      <SectionTitle>Afrika Maceraları</SectionTitle>
      
      {afrikaPosts.length > 0 ? (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
          gap: '40px' 
        }}>
          {afrikaPosts.map(post => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p>AkayBlog Afrika serüvenleri çok yakında!</p>
      )}
    </div>
  );
};

export default Afrika;