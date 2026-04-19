import React, { useState, useCallback, useEffect } from 'react';
import CinematicIntro from './components/Intro';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Products from './components/Products';
import Features from './components/Features';
import CTA from './components/CTA';
import Footer from './components/Footer';
import { ShoppingCart } from 'lucide-react';
import './App.css';

function App() {
  const [introStatus, setIntroStatus]       = useState('playing'); // playing, exiting, complete
  const [cartItems, setCartItems]         = useState([]);
  const [toast, setToast]                 = useState({ show: false, name: '' });
  const [activePill, setActivePill]       = useState(null);
  const [filterCategory, setFilterCategory] = useState(null);

  const handleAddToCart = useCallback((product) => {
    setCartItems(prev => [...prev, product]);
    setToast({ show: true, name: product.name });
    setTimeout(() => setToast(t => ({ ...t, show: false })), 2800);
  }, []);

  const handlePillClick = useCallback((pill) => {
    setActivePill(pill);
    setFilterCategory(pill);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleCategoryClick = useCallback((cat) => {
    setActivePill(cat);
    setFilterCategory(cat);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      {/* Cinematic intro — rendered above everything until complete */}
      {introStatus !== 'complete' && (
        <CinematicIntro 
          onExiting={() => setIntroStatus('exiting')}
          onComplete={() => setIntroStatus('complete')} 
        />
      )}

      {/* Main site — hidden behind while intro plays, then revealed */}
      <div
        style={{
          opacity: 1, /* Rely on the 99999 z-index intro overlay to mask it, avoiding dual-transparency blending */
          transform: introStatus === 'playing' ? 'translateY(40px) scale(0.98)' : 'translateY(0) scale(1)',
          transition: 'transform 1.4s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: introStatus === 'complete' ? 'all' : 'none',
        }}
      >
        <Header cartCount={cartItems.length} />

        <main>
          <Hero onPillClick={handlePillClick} activePill={activePill} />
          <Categories onCategoryClick={handleCategoryClick} />
          <Products filterCategory={filterCategory} onAddToCart={handleAddToCart} />
          <Features />
          <CTA />
        </main>

        <Footer />
      </div>

      {/* Cart toast */}
      <div
        className={`cart-toast ${toast.show ? 'show' : ''}`}
        role="status"
        aria-live="polite"
      >
        <div className="cart-toast-icon"><ShoppingCart size={16} /></div>
        <span><strong>{toast.name}</strong> added to cart</span>
      </div>
    </>
  );
}

export default App;
