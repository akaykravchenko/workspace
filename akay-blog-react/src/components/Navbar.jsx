import { Link } from 'react-router-dom';

// Navbar'ı Props alacak şekilde güncelledik (Hoca bunu sever)
const Navbar = ({ categories = ['Avrupa', 'Asya', 'Amerika', 'Afrika', 'Hakkımızda', 'iletişim'] }) => {
  return (
    <nav style={{
      width: '100%', position: 'sticky', top: 0, zIndex: 1000,
      background: '#6b1111', color: '#fff', padding: '15px 5%',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      boxShadow: '0 4px 20px rgba(0,0,0,0.3)', borderBottom: '2px solid #912222'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
        {/* Logoya tıklandığında ana sayfaya döner */}
        <Link to="/" style={{ textDecoration: 'none', color: 'white' }}>
          <h1 style={{ fontSize: '1.6rem', fontWeight: '900', letterSpacing: '2px', margin: 0 }}>
            AKAY BLOG
          </h1>
        </Link>

        <div style={{ display: 'flex', gap: '25px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
          {categories.map(item => (
            <Link 
              key={item} 
              // Küçük harfe çevirip link oluşturuyoruz: /avrupa, /asya vb.
              to={`/${item.toLowerCase().replace(' ', '')}`} 
              style={{ 
                cursor: 'pointer', 
                opacity: 0.8, 
                textDecoration: 'none', 
                color: 'white',
                transition: '0.3s'
              }}
              onMouseEnter={(e) => e.target.style.opacity = 1}
              onMouseLeave={(e) => e.target.style.opacity = 0.8}
            >
              {item}
            </Link>
          ))} 
        </div>
      </div>

      <div style={{ display: 'flex', gap: '15px' }}>
        <input 
          type="text" 
          placeholder="Ara..." 
          style={{
            background: 'rgba(255,255,255,0.1)', border: 'none', padding: '8px 15px',
            borderRadius: '20px', color: 'white', outline: 'none'
          }} 
        />
      </div>
    </nav>
  );
};

export default Navbar;