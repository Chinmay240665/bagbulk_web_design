import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PenTool, Box, Truck } from 'lucide-react';
import './HowItWorks.css';

gsap.registerPlugin(ScrollTrigger);

const HowItWorks = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const steps = containerRef.current.querySelectorAll('.step-item');
    const lineFill = containerRef.current.querySelector('.line-fill');
    
    gsap.to(lineFill, {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: true,
      }
    });

    steps.forEach((step, i) => {
      gsap.fromTo(step,
        { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: step,
            start: 'top 70%',
          }
        }
      );
    });
  }, []);

  return (
    <section className="section hiw-section">
      <div className="container" ref={containerRef}>
        <div className="text-center" style={{marginBottom: '80px'}}>
          <h2 className="text-h2">Simplicity at <span className="text-gradient">scale</span>.</h2>
        </div>
        
        <div className="timeline-container">
          <div className="timeline-line">
            <div className="line-fill"></div>
          </div>
          
          <div className="step-item left">
            <div className="step-content glass-panel">
              <div className="step-icon"><PenTool size={24} /></div>
              <h3>1. Design & Verify</h3>
              <p className="text-secondary">Upload your assets or use our 3D builder. Get instant structural proofing.</p>
            </div>
            <div className="step-node"></div>
          </div>
          
          <div className="step-item right">
            <div className="step-node"></div>
            <div className="step-content glass-panel">
              <div className="step-icon"><Box size={24} /></div>
              <h3>2. Production</h3>
              <p className="text-secondary">We print using carbon-neutral presses and cure with LED UV for unmatched vibrancy.</p>
            </div>
          </div>
          
          <div className="step-item left">
            <div className="step-content glass-panel">
              <div className="step-icon"><Truck size={24} /></div>
              <h3>3. Global Delivery</h3>
              <p className="text-secondary">Shipped flat to save space, arriving at your warehouse within 7 business days.</p>
            </div>
            <div className="step-node"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
