import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Truck, DollarSign, Layers, HeadphonesIcon, Zap, Award } from 'lucide-react';
import './Features.css';

gsap.registerPlugin(ScrollTrigger);

const TYPEWRITER_PHRASES = [
  "Retail Stores & Boutiques.",
  "E-Commerce & Logistics.",
  "Restaurants & Takeaway.",
  "Industrial Warehouses.",
  "Wholesale Distributors."
];

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    icon: DollarSign,
    title: 'Bulk Pricing — Up to 40% Off',
    desc: 'The more you order, the less you pay. Tiered pricing kicks in at 500, 1,000, and 5,000 units.',
  },
  {
    icon: Truck,
    title: 'Fast Nationwide Delivery',
    desc: 'Same-day dispatch on orders placed before 2 PM. Tracking included on every order.',
  },
  {
    icon: Layers,
    title: 'Custom Options Available',
    desc: 'Custom sizes, thicknesses, prints, and colors available for orders of 1,000+ units.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Dedicated B2B Support',
    desc: 'A real account manager, not a chatbot. Get quotes, reorders, and answers fast.',
  },
];

const Features = () => {
  const sectionRef = useRef(null);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Typewriter Effect
  useEffect(() => {
    let timer;
    const handleType = () => {
      const i = loopNum % TYPEWRITER_PHRASES.length;
      const fullText = TYPEWRITER_PHRASES[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      // Speed configuration: faster deletion, slower typing
      setTypingSpeed(isDeleting ? 30 : 80);

      // Handling pauses at the end of words or when fully deleted
      if (!isDeleting && text === fullText) {
        timer = setTimeout(() => setIsDeleting(true), 2000); // Hold the word for 2s
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(400); // Pause before next word starts
      } else {
        timer = setTimeout(handleType, typingSpeed);
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-item', {
        opacity: 0,
        x: -30,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.features-list', start: 'top 80%' },
      });
      gsap.from('.fv-card', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.features-visual', start: 'top 80%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section features" id="features" ref={sectionRef}>
      <div className="container">
        <div className="features-inner">
          {/* Left: Text */}
          <div className="features-text">
            <p className="section-label">Why Choose Us</p>
            <h2 className="section-title">Built for Businesses<br />That Move Fast</h2>
            <p className="section-subtitle">
              We supply over 5,000 businesses with quality plastic bags at honest bulk prices — with the service they deserve.
            </p>

            <div className="typewriter-container">
              <span className="typewriter-prefix">Built perfect for:</span>
              <span className="typewriter-text">{text}</span>
              <span className="typewriter-cursor">|</span>
            </div>

            <div className="features-list">
              {FEATURES.map((f) => {
                const Icon = f.icon;
                return (
                  <div className="feature-item" key={f.title}>
                    <div className="feature-icon"><Icon size={22} /></div>
                    <div>
                      <div className="feature-title">{f.title}</div>
                      <p className="feature-desc">{f.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Visual */}
          <div className="features-visual">
            {/* Main card */}
            <div className="fv-card fv-card-main">
              <div className="fv-card-main-img">
                <img src="/tshirt_bag.png" alt="Featured product" />
              </div>
              <div className="fv-card-main-label">T-Shirt Bags</div>
              <div className="fv-card-main-sub">From $18.99 / 500 pcs</div>
            </div>

            {/* Mini card A */}
            <div className="fv-card fv-card-mini fv-card-a">
              <div className="fv-mini-icon"><Zap size={18} /></div>
              <div>
                <div className="fv-mini-val">24h Ship</div>
                <div className="fv-mini-key">Same-day dispatch</div>
              </div>
            </div>

            {/* Mini card B */}
            <div className="fv-card fv-card-mini fv-card-b">
              <div className="fv-mini-icon"><Award size={18} /></div>
              <div>
                <div className="fv-mini-val">5,000+</div>
                <div className="fv-mini-key">Businesses served</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
