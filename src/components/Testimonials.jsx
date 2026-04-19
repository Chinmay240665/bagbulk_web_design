import React from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    quote: "Apaperbag completely changed how we package. The precision and quality are completely unmatched in the industry.",
    author: "Elena R.",
    role: "Creative Director, Lumina"
  },
  {
    quote: "We scaled from 1,000 to 100,000 boxes seamlessly. The 3D platform is genius.",
    author: "Marcus T.",
    role: "Founder, Zenith Co."
  },
  {
    quote: "The holographic materials give our brand a futuristic edge. It looks exactly like the render.",
    author: "Sarah L.",
    role: "VP Marketing, Nova"
  }
];

const Testimonials = () => {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <h2 className="text-h2 text-center" style={{marginBottom: '64px'}}>Don't just take our word for it.</h2>
        
        <div className="testimonials-grid">
          {testimonials.map((test, index) => (
            <div key={index} className="testimonial-card glass-panel" style={{transitionDelay: `${index * 100}ms`}}>
              <div className="stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="white" className="star-icon" />)}
              </div>
              <p className="quote">"{test.quote}"</p>
              <div className="author-info">
                <div className="author-avatar"></div>
                <div>
                  <h4 className="author-name">{test.author}</h4>
                  <span className="author-role text-secondary">{test.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
