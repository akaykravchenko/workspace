import SectionTitle from '../components/SectionTitle';

const About = () => {
  return (
    <div style={{ padding: '60px 5%', maxWidth: '1000px', margin: '0 auto', lineHeight: '1.8' }}>
      <SectionTitle>AkayBlog Hakkında</SectionTitle>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', marginTop: '40px' }}>
   
        <section>
          <h2 style={{ color: '#6b1111' }}>Yolculuğun Başladığı Yer</h2>
          <p>
            AkayBlog, 2012'den bu yana biriken seyahat tutkusunun, modern web teknolojileriyle buluştuğu bir platformdur. 
            Burada sadece gidilen yerleri değil, o yerlerin hissettirdiklerini, akademik bir disiplinle harmanlanmış 
            verileri ve gerçek deneyimleri paylaşıyoruz.
          </p>
        </section>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
          <div style={{ padding: '30px', backgroundColor: '#fff', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', borderTop: '5px solid #6b1111' }}>
            <h3 style={{ color: '#6b1111' }}>Neden AkayBlog?</h3>
            <p>Üniversite yıllarımda başlayan akademik araştırmalarımı ve veri toplama merakımı, gezdiğim 24'ten fazla ülkeyle birleştirerek size en doğru rehberi sunuyorum.</p>
          </div>
          <div style={{ padding: '30px', backgroundColor: '#fff', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', borderTop: '5px solid #6b1111' }}>
            <h3 style={{ color: '#6b1111' }}>Hedefimiz</h3>
            <p>Türkiye'den çıkan, global standartlarda içerik üreten ve her kıtadan (Avrupa, Asya, Amerika, Afrika) benzersiz rotalar sunan en büyük bağımsız blog olmak.</p>
          </div>
        </div>

        <section style={{ backgroundColor: '#f9f9f9', padding: '40px', borderRadius: '20px', textAlign: 'center' }}>
          <h2 style={{ color: '#6b1111' }}>Bana Ulaşın</h2>
          <p>Projeler, iş birlikleri veya sadece rota danışmak için her zaman yazabilirsiniz.</p>
          <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '30px', fontWeight: 'bold' }}>
            <span> akaykravchenko@gmail.com</span>
            <span> Antalya, Türkiye</span>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;