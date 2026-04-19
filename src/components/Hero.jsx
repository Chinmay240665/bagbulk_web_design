import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Zap, ShieldCheck, Truck } from 'lucide-react';
import './Hero.css';

const PILLS = ['T-Shirt Bags', 'Flat Bags', 'Ziplock Bags', 'Poly Mailers', 'Trash Bags'];

const Hero = ({ onPillClick, activePill }) => {
  const contentRef = useRef(null);
  const visualRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });
      tl.from('.hero-badge', { opacity: 0, y: 20, duration: 0.7, ease: 'power3.out' })
        .from('.hero-title', { opacity: 0, y: 30, duration: 0.9, ease: 'power3.out' }, '-=0.4')
        .from('.hero-subtitle', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out' }, '-=0.6')
        .from('.hero-cta', { opacity: 0, y: 20, duration: 0.7, ease: 'power3.out' }, '-=0.5')
        .from('.hero-stat', { opacity: 0, y: 16, duration: 0.6, stagger: 0.12, ease: 'power2.out' }, '-=0.3')
        .from('.hero-image-wrap', { opacity: 0, scale: 0.92, duration: 1.2, ease: 'power3.out' }, '-=0.9')
        .from('.hero-float-card', { opacity: 0, scale: 0.85, duration: 0.6, stagger: 0.2, ease: 'back.out(1.7)' }, '-=0.6')
        .from('.pill', { opacity: 0, y: 12, stagger: 0.08, duration: 0.5, ease: 'power2.out' }, '-=0.4');
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="hero">
      {/* Background orbs */}
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />

      <div className="container">
        <div className="hero-grid">
          {/* ── Content ── */}
          <div ref={contentRef}>
            <div className="hero-badge">
              <div className="hero-badge-dot" />
              Trusted by 5,000+ Businesses
            </div>

            <h1 className="hero-title">
              Bulk Plastic Bags,{' '}
              <span className="text-gradient">Simplified.</span>
            </h1>

            <p className="hero-subtitle">
              Premium quality. Fast delivery. Built for your business — 
              from small retailers to large-scale distributors.
            </p>

            <div className="hero-cta">
              <a href="#products" className="btn btn-primary">
                Shop Now <ArrowRight size={17} />
              </a>
              <a href="#categories" className="btn btn-secondary">
                Explore Categories
              </a>
            </div>

            {/* Stats */}
            <div className="hero-stats">
              {[
                { value: '500+', label: 'SKUs Available' },
                { value: '24h', label: 'Fast Shipping' },
                { value: '5K+', label: 'Happy Clients' },
              ].map((s) => (
                <div className="hero-stat" key={s.label}>
                  <div className="hero-stat-value">{s.value}</div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Visual ── */}
          <div className="hero-visual" ref={visualRef}>
            <div className="hero-image-wrap">
              <div className="hero-image-glow" />
              <img
                src="/hero_bags.png"
                alt="Premium plastic bags"
                className="hero-img"
              />

              {/* Floating card 1 */}
              <div className="hero-float-card hero-float-card-1">
                <div className="hero-float-card-icon"><Zap size={18} /></div>
                <div>
                  <div className="hero-float-card-title">Same-Day Dispatch</div>
                  <div className="hero-float-card-sub">Orders before 2 PM</div>
                </div>
              </div>

              {/* Floating card 2 */}
              <div className="hero-float-card hero-float-card-2">
                <div className="hero-float-card-icon"><ShieldCheck size={18} /></div>
                <div>
                  <div className="hero-float-card-title">Bulk Pricing</div>
                  <div className="hero-float-card-sub">Up to 40% off on orders 1000+</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Category pills */}
        <div className="hero-pills-wrap">
          <div className="hero-pills-label">Browse by category</div>
          <div className="hero-pills">
            {PILLS.map((p) => (
              <button
                key={p}
                className={`pill ${activePill === p ? 'active' : ''}`}
                onClick={() => onPillClick?.(p)}
                id={`pill-${p.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
