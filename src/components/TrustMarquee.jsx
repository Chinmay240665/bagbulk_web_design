import React from 'react';
import './TrustMarquee.css';

const logos = [
  'Acme Corp', 'GlobalTech', 'Stark Ind.', 'Wayne Ent.', 'InGen', 'Cyberdyne', 'Massive Dynamic'
];

const TrustMarquee = () => {
  return (
    <section className="marquee-section">
      <p className="marquee-label">Trusted by visionaries at</p>
      <div className="marquee-container">
        <div className="marquee-content">
          {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
            <div key={index} className="logo-item">
              <span>{logo}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustMarquee;
