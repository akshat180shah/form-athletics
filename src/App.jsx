import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import Contact from './pages/Contact';

const PAGE_TITLES = {
  '/': 'FORM ATHLETICS — Custom Performance Teamwear',
  '/shop': 'Shop Collection | FORM ATHLETICS',
  '/about': 'About Us | FORM ATHLETICS',
  '/contact': 'Start Your Order | FORM ATHLETICS',
};

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = PAGE_TITLES[pathname] || PAGE_TITLES['/'];

    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <BrowserRouter>
      <ScrollManager />
      <Navbar />
      <main id="main-content">
        <Routes>
          <Route
            path="/"
            element={<Home onSelectProduct={setSelectedProduct} />}
          />
          <Route
            path="/shop"
            element={<Shop onSelectProduct={setSelectedProduct} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={<Home onSelectProduct={setSelectedProduct} />}
          />
        </Routes>
      </main>
      <Footer />
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </BrowserRouter>
  );
}
