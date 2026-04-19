import React, { useEffect, useState } from 'react';
import { ShoppingCart, Menu, X, Search } from 'lucide-react';
import Logo from './Logo';
import './Header.css';

const Header = ({ cartCount = 0 }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-inner">
          {/* Logo */}
          <a href="/" className="logo">
            <div className="logo-icon-wrap">
              <Logo size={28} />
            </div>
            BagBulk
          </a>

          {/* Navigation Overlay */}
          <nav className={`nav ${mobileOpen ? 'nav-open' : ''}`}>
            <a href="#categories" onClick={() => setMobileOpen(false)}>Categories</a>
            <a href="#products" onClick={() => setMobileOpen(false)}>Products</a>
            <a href="#features" onClick={() => setMobileOpen(false)}>Why Us</a>
            <a href="#footer" onClick={() => setMobileOpen(false)}>Contact</a>
          </nav>

          {/* Actions */}
          <div className="header-actions">
            <button className="cart-btn" id="cart-btn" aria-label="Shopping cart">
              <ShoppingCart size={18} />
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
            <a href="#products" className="btn btn-primary" style={{ padding: '10px 22px', fontSize: '0.875rem' }}>
              Shop Now
            </a>
            <button
              className="mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
