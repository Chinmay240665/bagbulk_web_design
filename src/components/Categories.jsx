import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag, Package, Archive, Send, Trash2, ArrowRight } from 'lucide-react';
import './Categories.css';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  {
    id: 'tshirt',
    tag: 'Retail',
    name: 'T-Shirt Bags',
    desc: 'High-density polyethylene bags with cut-out handles. Ideal for retail and grocery stores.',
    icon: ShoppingBag,
    img: '/tshirt_bag.png',
  },
  {
    id: 'flat',
    tag: 'Produce',
    name: 'Flat Bags',
    desc: 'Clear, open-top bags perfect for produce, bakery items, and general packaging.',
    icon: Package,
    img: '/flat_bag.png',
  },
  {
    id: 'ziplock',
    tag: 'Storage',
    name: 'Ziplock Bags',
    desc: 'Reclosable zipper seal bags for food storage, specimens, and multi-use packaging.',
    icon: Archive,
    img: '/ziplock_bag.png',
  },
  {
    id: 'mailer',
    tag: 'Shipping',
    name: 'Poly Mailers',
    desc: 'Lightweight, durable mailing bags with self-seal adhesive strip for e-commerce.',
    icon: Send,
    img: '/poly_mailer.png',
  },
  {
    id: 'trash',
    tag: 'Waste',
    name: 'Trash Bags',
    desc: 'Heavy-duty garbage liners available in multiple sizes, thicknesses, and colors.',
    icon: Trash2,
    img: '/trash_bag.png',
  },
  {
    id: 'custom',
    tag: 'Custom',
    name: 'Custom Orders',
    desc: 'Need something specific? Our team handles custom sizes, prints, and materials.',
    icon: Package,
    img: null,
  },
];

const Categories = ({ onCategoryClick }) => {
  const gridRef = useRef(null);

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.category-card');
    if (!cards) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  return (
    <section className="section categories" id="categories">
      <div className="container">
        <div className="categories-header">
          <p className="section-label">Browse Categories</p>
          <h2 className="section-title">Everything You Need,<br />In One Place</h2>
          <p className="section-subtitle">
            From lightweight produce bags to heavy-duty poly mailers — find the exact bag for your business.
          </p>
        </div>

        <div className="categories-grid" ref={gridRef}>
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className="category-card"
                onClick={() => onCategoryClick?.(cat.name)}
                id={`category-${cat.id}`}
                role="button"
                tabIndex={0}
              >
                <div className="category-img-wrap">
                  {cat.img ? (
                    <img src={cat.img} alt={cat.name} />
                  ) : (
                    <div className="category-img-icon">
                      <Icon size={36} />
                    </div>
                  )}
                </div>
                <div className="category-body">
                  <span className="category-tag">{cat.tag}</span>
                  <h3 className="category-name">{cat.name}</h3>
                  <p className="category-desc">{cat.desc}</p>
                  <div className="category-arrow">
                    <ArrowRight size={15} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
