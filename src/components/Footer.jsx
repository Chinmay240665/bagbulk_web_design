import React from 'react';
import { Globe, Link, MessageCircle, Mail, Phone } from 'lucide-react';
import Logo from './Logo';
import './Footer.css';

const Footer = () => (
  <footer className="footer" id="footer">
    <div className="container">
      <div className="footer-grid">
        {/* Brand */}
        <div>
          <div className="footer-brand-logo">
            <div className="footer-brand-logo-icon"><Logo size={24} /></div>
            BagBulk
          </div>
          <p className="footer-brand-desc">
            The modern wholesale destination for plastic bags. Premium quality, bulk pricing, and fast nationwide delivery.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Website"><Globe size={16} /></a>
            <a href="#" aria-label="LinkedIn"><Link size={16} /></a>
            <a href="#" aria-label="Chat"><MessageCircle size={16} /></a>
            <a href="mailto:hello@bagbulk.com" aria-label="Email"><Mail size={16} /></a>
          </div>
        </div>

        {/* Products */}
        <div className="footer-col">
          <div className="footer-col-title">Products</div>
          <ul>
            <li><a href="#products">T-Shirt Bags</a></li>
            <li><a href="#products">Flat Bags</a></li>
            <li><a href="#products">Ziplock Bags</a></li>
            <li><a href="#products">Poly Mailers</a></li>
            <li><a href="#products">Trash Bags</a></li>
          </ul>
        </div>

        {/* Company */}
        <div className="footer-col">
          <div className="footer-col-title">Company</div>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Wholesale Program</a></li>
            <li><a href="#">Custom Orders</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <div className="footer-col-title">Contact</div>
          <ul>
            <li>
              <a href="mailto:hello@bagbulk.com">
                <Mail size={13} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />
                hello@bagbulk.com
              </a>
            </li>
            <li>
              <a href="tel:+18005550100">
                <Phone size={13} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />
                1-800-555-0100
              </a>
            </li>
            <li><a href="#">Order Tracking</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">Request a Quote</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p className="footer-copy">© 2025 BagBulk. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Sitemap</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
