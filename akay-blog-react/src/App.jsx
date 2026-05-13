import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Sayfa Importları
import Home from './pages/Home'; 
import Contact from './pages/Contact';
import About from './pages/About';
import Avrupa from './pages/Europe'; 
import Asya from './pages/Asia';
import America from './pages/America';
import Afrika from './pages/Africa';
import BlogDetail from './pages/BlogDetail';
import Tastes from './pages/Tastes';
import Lottery from './pages/Lottery';
import Booking from './pages/Booking';

// Sabit Bileşenler
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Stil
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div style={{ backgroundColor: '#fcfcfc', minHeight: '100vh', fontFamily: 'sans-serif' }}>
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          
          <Route path="/avrupa" element={<Avrupa />} />
          <Route path="/asya" element={<Asya />} />
          <Route path="/amerika" element={<America />} />
          <Route path="/afrika" element={<Afrika />} />
          <Route path="/hakkımızda" element={<About />} />
          <Route path="/iletişim" element={<Contact />} />

          <Route path="/konaklama" element={<Booking />} />
          <Route path="/lezzetler" element={<Tastes />} />
          <Route path="/rotalar" element={<Lottery />} />
          <Route path="/ipuclari" element={<div>İpuçları Sayfası Çok Yakında...</div>} />

          <Route path="/blog/:id" element={<BlogDetail />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;