import BlogCard from '../components/BlogCard';
import SectionTitle from '../components/SectionTitle';
import { blogPosts } from '../data/posts';

const Asya = () => {

  const asyaPosts = blogPosts.filter(post => post.category === "ASYA");

  return (
    <div style={{ padding: '40px 5%', maxWidth: '1440px', margin: '0 auto' }}>
      <SectionTitle>Asya'nın Mistik Rotaları</SectionTitle>
      
      {asyaPosts.length > 0 ? (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
          gap: '40px' 
        }}>
          {asyaPosts.map(post => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p>AkayBlog Asya yakında sizlerle...</p>
      )}
    </div>
  );
};

export default Asya;