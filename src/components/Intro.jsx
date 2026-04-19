import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Logo from './Logo';
import './Intro.css';

/**
 * CinematicIntro (Hybrid)
 * A premium branding animation that merges the beautiful typography/glass sequences
 * directly into the zoom-through logo camera push.
 */
const CinematicIntro = ({ onExiting, onComplete }) => {
  const overlayRef   = useRef(null);
  const bgRef        = useRef(null);
  
  // Shapes
  const shape1Ref    = useRef(null);
  const shape2Ref    = useRef(null);
  const shape3Ref    = useRef(null);
  const shape4Ref    = useRef(null);
  const shape5Ref    = useRef(null);
  const shape6Ref    = useRef(null);
  
  // Typography
  const eyebrowRef   = useRef(null);
  const headlineRef  = useRef(null);
  const taglineRef   = useRef(null);
  const progressRef  = useRef(null);
  const fillRef      = useRef(null);
  
  // Logo
  const logoRef      = useRef(null);

  useEffect(() => {
    // Scatter particles
    const particles = [];
    const overlay = overlayRef.current;
    
    for (let i = 0; i < 24; i++) {
      const el = document.createElement('div');
      el.className = 'intro-particle';
      el.style.left  = `${Math.random() * 100}%`;
      el.style.top   = `${Math.random() * 100}%`;
      el.style.width  = `${2 + Math.random() * 4}px`;
      el.style.height = el.style.width;
      overlay.appendChild(el);
      particles.push(el);
    }

    // Master Timeline
    const master = gsap.timeline({
      onComplete: () => {
        gsap.delayedCall(0.05, () => onComplete?.());
      },
    });

    /* ── Phase 1: Dark reveal (0s – 0.6s) ── */
    master.fromTo(bgRef.current, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.inOut' });

    /* ── Phase 2: Orbs bloom in (0.3s – 1.0s) ── */
    master.to([shape1Ref.current, shape2Ref.current], { opacity: 1, scale: 1, duration: 1.2, stagger: 0.15, ease: 'power3.out' }, '-=0.5');
    master.fromTo([shape3Ref.current, shape4Ref.current, shape5Ref.current, shape6Ref.current], 
      { opacity: 0, scale: 0.7, y: 30 }, 
      { opacity: 1, scale: 1, y: 0, duration: 1.0, stagger: 0.1, ease: 'back.out(1.4)' }, '-=0.9');

    /* ── Ambient floating animation ── */
    gsap.to(shape1Ref.current, { y: -25, x: 15, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to(shape2Ref.current, { y: 20, x: -12, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to(shape3Ref.current, { y: -16, rotate: -8, duration: 5.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to(shape4Ref.current, { y: 18, rotate: 12, duration: 6.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to(shape5Ref.current, { y: -12, x: 8, duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to(shape6Ref.current, { y: 14, x: -6, duration: 5, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    /* ── Particle drift ── */
    particles.forEach(p => {
      gsap.to(p, {
        opacity: 0.3 + Math.random() * 0.4,
        y: -(30 + Math.random() * 60),
        x: (Math.random() - 0.5) * 40,
        duration: 3 + Math.random() * 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: Math.random() * 2,
      });
    });

    /* ── Phase 3: Typography reveal (1.0s – 1.8s) ── */
    master.to(progressRef.current, { opacity: 1, duration: 0.4, ease: 'power2.out' }, '-=0.3');
    master.to(fillRef.current, { width: '100%', duration: 3.2, ease: 'power1.inOut' }, '<');
    master.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=3.1');
    master.to(headlineRef.current, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=2.8');
    master.to(taglineRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=2.4');

    /* ── Phase 4: Dwell (hold for 0.8s) ── */
    master.to({}, { duration: 0.6 });

    /* ── Phase 5: Fade Out Shapes + Text ── */
    master.to(
      [eyebrowRef.current, headlineRef.current, taglineRef.current, progressRef.current],
      { opacity: 0, y: -12, duration: 0.5, stagger: 0.05, ease: 'power2.in' }
    );
    master.to(
      [shape1Ref.current, shape2Ref.current, shape3Ref.current, shape4Ref.current, shape5Ref.current, shape6Ref.current],
      { opacity: 0, scale: 0.5, duration: 0.6, ease: 'power2.in' },
      '<'
    );

    /* ── Phase 6: THE UPDATED LOGO REVEAL ── */
    gsap.set(logoRef.current, { opacity: 0, scale: 0.9, filter: 'blur(10px)' });

    master.to(logoRef.current, {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      duration: 1.2,
      ease: 'power3.out'
    });

    master.to({}, { duration: 1.0 }); // brief hold

    /* ── Phase 7: ZOOM THROUGH EXIT ── */
    master.add(() => {
      // Delay the main website lift physics by 0.5s so it aligns with the background fade
      setTimeout(() => onExiting?.(), 500); 

      // Blast the logo forward massively and quickly
      gsap.to(logoRef.current, {
        scale: 25, // Zoom massively to shoot past camera
        opacity: 0,
        filter: 'blur(30px) drop-shadow(0 0 100px rgba(124,58,237,1))', 
        duration: 0.9,
        ease: 'power3.in' 
      });
      
      // Keep the overlay pitch black so the website is hidden until the blast is almost over.
      // Then dissolve it much faster (0.6s duration)
      gsap.to(overlayRef.current, { 
        opacity: 0, 
        duration: 0.6, 
        delay: 0.5, 
        ease: 'power2.inOut' 
      });
    });

    // Wait for the delayed spatial transition to fully clear before unmounting overlay
    master.to({}, { duration: 1.2 });

    return () => {
      master.kill();
      particles.forEach(p => p.remove());
    };
  }, [onExiting, onComplete]);

  return (
    <div className="intro-overlay" ref={overlayRef} aria-hidden="true">
      <div className="intro-bg" ref={bgRef} />
      <div className="intro-noise" />

      {/* Glass shapes */}
      <div className="intro-shapes">
        <div className="intro-shape intro-shape-1" ref={shape1Ref} />
        <div className="intro-shape intro-shape-2" ref={shape2Ref} />
        <div className="intro-shape intro-shape-3" ref={shape3Ref} />
        <div className="intro-shape intro-shape-4" ref={shape4Ref} />
        <div className="intro-shape intro-shape-5" ref={shape5Ref} />
        <div className="intro-shape intro-shape-6" ref={shape6Ref} />
      </div>

      {/* Typography */}
      <div className="intro-text">
        <span className="intro-eyebrow" ref={eyebrowRef}>BagBulk — Premium Wholesale</span>
        <h1 className="intro-headline" ref={headlineRef}>
          Packaging,&nbsp;<em>Refined.</em>
        </h1>
        <span className="intro-tagline" ref={taglineRef}>Bulk quality. Fast delivery. Built for business.</span>
      </div>

      {/* Progress bar */}
      <div className="intro-progress" ref={progressRef}>
        <div className="intro-progress-fill" ref={fillRef} />
      </div>

      {/* New Logo Focus */}
      <div className="intro-logo-focus" ref={logoRef}>
        <Logo size={100} color="currentColor" />
      </div>
    </div>
  );
};

export default CinematicIntro;
