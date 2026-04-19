import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle, Package, Star, Zap } from 'lucide-react';
import './CTA.css';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  'T-Shirt Bags', 'Ziplock Bags', 'Poly Mailers', 'Flat Bags', 'Trash Bags',
  'T-Shirt Bags', 'Ziplock Bags', 'Poly Mailers', 'Flat Bags', 'Trash Bags',
];

const CTA = () => {
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-inner > *', {
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-inner', start: 'top 80%' },
      });
    }, ctaRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Trust Marquee */}
      <div className="marquee-section">
        <div className="marquee-label">Available bag types</div>
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <div className="marquee-item" key={i}>
              <Package size={14} />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <section className="cta-section" ref={ctaRef}>
        <div className="container">
          <div className="cta-inner">
            <div className="cta-blob cta-blob-1" />
            <div className="cta-blob cta-blob-2" />

            <div className="cta-tag">
              <Star size={12} fill="currentColor" />
              Trusted by 5,000+ Businesses
            </div>

            <h2 className="cta-title">
              Get the Right Bags,<br />Faster.
            </h2>

            <p className="cta-sub">
              Start your bulk order today. Volume discounts, fast dispatch, and a team that actually picks up the phone.
            </p>

            <div className="cta-actions">
              <a href="#products" className="btn-cta-primary" id="cta-start-order">
                Start Your Order <ArrowRight size={18} />
              </a>
              <a href="#footer" className="btn-cta-secondary">
                Request a Quote
              </a>
            </div>

            <div className="cta-trust">
              {['No minimums on most items', 'Same-day shipping', 'Bulk discounts up to 40%'].map((t, i, arr) => (
                <React.Fragment key={t}>
                  <div className="cta-trust-item">
                    <CheckCircle size={14} />
                    {t}
                  </div>
                  {i < arr.length - 1 && <div className="cta-trust-dot" />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CTA;
