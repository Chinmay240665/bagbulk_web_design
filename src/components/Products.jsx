import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingCart, Plus, Package, SlidersHorizontal,  } from 'lucide-react';
import './Products.css';

gsap.registerPlugin(ScrollTrigger);

const ALL_PRODUCTS = [
  { id: 1, name: 'HDPE T-Shirt Bags', category: 'T-Shirt Bags', size: 'Medium', thickness: '0.5 mil', type: 'HDPE', price: 18.99, unit: '/500 pcs', img: '/tshirt_bag.png', badge: 'hot' },
  { id: 2, name: 'HDPE T-Shirt Bags', category: 'T-Shirt Bags', size: 'Large', thickness: '0.8 mil', type: 'HDPE', price: 24.99, unit: '/500 pcs', img: '/tshirt_bag.png', badge: null },
  { id: 3, name: 'Clear Flat Poly Bags', category: 'Flat Bags', size: '4×6"', thickness: '1.5 mil', type: 'LDPE', price: 12.50, unit: '/1000 pcs', img: '/flat_bag.png', badge: 'new' },
  { id: 4, name: 'Clear Flat Poly Bags', category: 'Flat Bags', size: '6×9"', thickness: '2 mil', type: 'LDPE', price: 16.99, unit: '/1000 pcs', img: '/flat_bag.png', badge: null },
  { id: 5, name: 'Ziplock Storage Bags', category: 'Ziplock Bags', size: 'Quart', thickness: '1.75 mil', type: 'LDPE', price: 22.00, unit: '/500 pcs', img: '/ziplock_bag.png', badge: null },
  { id: 6, name: 'Ziplock Storage Bags', category: 'Ziplock Bags', size: 'Gallon', thickness: '1.75 mil', type: 'LDPE', price: 29.99, unit: '/500 pcs', img: '/ziplock_bag.png', badge: 'sale' },
  { id: 7, name: 'White Poly Mailers', category: 'Poly Mailers', size: '6×9"', thickness: '2.5 mil', type: 'Co-Ex', price: 19.49, unit: '/200 pcs', img: '/poly_mailer.png', badge: 'new' },
  { id: 8, name: 'White Poly Mailers', category: 'Poly Mailers', size: '10×13"', thickness: '2.5 mil', type: 'Co-Ex', price: 27.99, unit: '/200 pcs', img: '/poly_mailer.png', badge: null },
  { id: 9, name: 'Heavy Duty Trash Bags', category: 'Trash Bags', size: '33 Gallon', thickness: '0.9 mil', type: 'HDPE', price: 34.99, unit: '/100 pcs', img: '/trash_bag.png', badge: null },
  { id: 10, name: 'Extra Heavy Trash Bags', category: 'Trash Bags', size: '55 Gallon', thickness: '1.5 mil', type: 'LDPE', price: 44.99, unit: '/100 pcs', img: '/trash_bag.png', badge: 'hot' },
  { id: 11, name: 'Clear Reclosable Bags', category: 'Ziplock Bags', size: '3×5"', thickness: '2 mil', type: 'LDPE', price: 14.99, unit: '/1000 pcs', img: '/ziplock_bag.png', badge: null },
  { id: 12, name: 'Bubble Poly Mailers', category: 'Poly Mailers', size: '8×11"', thickness: '3 mil', type: 'Co-Ex', price: 36.50, unit: '/100 pcs', img: '/poly_mailer.png', badge: 'sale' },
];

const SIZES = ['All Sizes', 'Small', 'Medium', 'Large', 'Quart', 'Gallon', '3×5"', '4×6"', '6×9"', '8×11"', '10×13"', '33 Gallon', '55 Gallon'];
const THICKNESSES = ['All Thicknesses', '0.5 mil', '0.8 mil', '0.9 mil', '1.5 mil', '1.75 mil', '2 mil', '2.5 mil', '3 mil'];
const TYPES = ['All Types', 'HDPE', 'LDPE', 'Co-Ex'];
const SORT_OPTIONS = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Newest'];

const Products = ({ filterCategory, onAddToCart }) => {
  const [size, setSize] = useState('All Sizes');
  const [thickness, setThickness] = useState('All Thicknesses');
  const [type, setType] = useState('All Types');
  const [sort, setSort] = useState('Featured');
  const gridRef = useRef(null);

  // Derive filtered & sorted list
  let products = ALL_PRODUCTS.filter(p => {
    if (filterCategory && filterCategory !== 'All') {
      if (!p.category.toLowerCase().includes(filterCategory.toLowerCase().replace(' bags', '').split(' ')[0])) return false;
    }
    if (size !== 'All Sizes' && p.size !== size) return false;
    if (thickness !== 'All Thicknesses' && p.thickness !== thickness) return false;
    if (type !== 'All Types' && p.type !== type) return false;
    return true;
  });

  if (sort === 'Price: Low to High') products = [...products].sort((a, b) => a.price - b.price);
  else if (sort === 'Price: High to Low') products = [...products].sort((a, b) => b.price - a.price);
  else if (sort === 'Newest') products = [...products].filter(p => p.badge === 'new').concat(products.filter(p => p.badge !== 'new'));

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.product-card');
    if (!cards?.length) return;
    gsap.fromTo(cards,
      { opacity: 0, y: 30, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.07, ease: 'power3.out',
        scrollTrigger: { trigger: gridRef.current, start: 'top 85%', once: true }
      }
    );
  }, []);

  // Re-animate on filter change
  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.product-card');
    if (!cards?.length) return;
    gsap.fromTo(cards, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.05, ease: 'power2.out' });
  }, [size, thickness, type, sort, filterCategory]);

  const handleAddToCart = (product) => {
    onAddToCart?.(product);
    // button flash feedback
  };

  return (
    <section className="section products" id="products">
      <div className="container">
        {/* Header */}
        <div className="products-header">
          <div className="products-header-text">
            <p className="section-label">Our Products</p>
            <h2 className="section-title">Shop by Product</h2>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="filter-bar" id="filter-bar">
          <SlidersHorizontal size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />

          <div className="filter-group">
            <span className="filter-label">Size</span>
            <select className="filter-select" id="filter-size" value={size} onChange={e => setSize(e.target.value)}>
              {SIZES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div className="filter-divider" />

          <div className="filter-group">
            <span className="filter-label">Thickness</span>
            <select className="filter-select" id="filter-thickness" value={thickness} onChange={e => setThickness(e.target.value)}>
              {THICKNESSES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div className="filter-divider" />

          <div className="filter-group">
            <span className="filter-label">Type</span>
            <select className="filter-select" id="filter-type" value={type} onChange={e => setType(e.target.value)}>
              {TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div className="filter-divider" />

          <div className="filter-group">
            <span className="filter-label">Sort</span>
            <select className="filter-select" id="filter-sort" value={sort} onChange={e => setSort(e.target.value)}>
              {SORT_OPTIONS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <span className="filter-result-count">{products.length} products</span>
        </div>

        {/* Grid */}
        <div className="products-grid" ref={gridRef}>
          {products.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon"><Package size={32} /></div>
              <h3>No products found</h3>
              <p>Try adjusting your filters to see more options.</p>
            </div>
          ) : (
            products.map(product => (
              <div className="product-card" key={product.id} id={`product-${product.id}`}>
                <div className="product-img-wrap">
                  {product.img ? (
                    <img src={product.img} alt={product.name} />
                  ) : (
                    <div className="product-img-placeholder">
                      <Package size={28} />
                    </div>
                  )}
                  {product.badge && (
                    <span className={`product-badge badge-${product.badge}`}>
                      {product.badge === 'hot' ? '🔥 Hot' : product.badge === 'new' ? 'New' : 'Sale'}
                    </span>
                  )}
                  <button className="product-quick-add" onClick={() => handleAddToCart(product)} aria-label="Quick add">
                    <Plus size={16} />
                  </button>
                </div>

                <div className="product-body">
                  <div className="product-category">{product.category}</div>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-specs">{product.size} · {product.thickness} · {product.type}</p>
                  <div className="product-footer">
                    <div className="product-price">
                      <span className="price-main">${product.price.toFixed(2)}</span>
                      <span className="price-unit">{product.unit}</span>
                    </div>
                    <button
                      className="add-to-cart-btn"
                      id={`add-cart-${product.id}`}
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingCart size={14} /> Add
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Products;
