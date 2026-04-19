import React, { useState } from 'react';
import { SlidersHorizontal, UploadCloud, Check } from 'lucide-react';
import './Customizer.css';

const Customizer = () => {
  const [activeMaterial, setActiveMaterial] = useState('matte');
  
  return (
    <section className="section customizer-section">
      <div className="container">
        <div className="customizer-header text-center">
          <h2 className="text-h2">Design your <span className="text-gradient">legacy</span>.</h2>
          <p className="text-subtitle">Our high-fidelity studio brings your vision to life in real-time.</p>
        </div>
        
        <div className="customizer-portal glass-panel">
          {/* Left Side: Visual */}
          <div className="customizer-visual">
            <div className={`box-model-mockup material-${activeMaterial}`}>
              <div className="box-face front">YOUR LOGO</div>
              <div className="box-face top"></div>
              <div className="box-face right"></div>
            </div>
            <div className="visual-glow"></div>
          </div>
          
          {/* Right Side: Controls */}
          <div className="customizer-controls">
            <div className="control-group">
              <div className="control-header">
                <SlidersHorizontal size={20} className="icon-accent" />
                <h3>Dimensions</h3>
              </div>
              <div className="sliders">
                <div className="slider-row">
                  <span>Length</span>
                  <input type="range" min="1" max="100" defaultValue="50" className="custom-slider" />
                </div>
                <div className="slider-row">
                  <span>Width</span>
                  <input type="range" min="1" max="100" defaultValue="40" className="custom-slider" />
                </div>
              </div>
            </div>
            
            <div className="control-group">
              <div className="control-header">
                <h3>Material Finish</h3>
              </div>
              <div className="material-options">
                <button 
                  className={`material-btn ${activeMaterial === 'matte' ? 'active' : ''}`}
                  onClick={() => setActiveMaterial('matte')}
                >
                  {activeMaterial === 'matte' && <Check size={16} />} Matte
                </button>
                <button 
                  className={`material-btn ${activeMaterial === 'gloss' ? 'active' : ''}`}
                  onClick={() => setActiveMaterial('gloss')}
                >
                  {activeMaterial === 'gloss' && <Check size={16} />} Gloss
                </button>
                <button 
                  className={`material-btn ${activeMaterial === 'holographic' ? 'active' : ''}`}
                  onClick={() => setActiveMaterial('holographic')}
                >
                  {activeMaterial === 'holographic' && <Check size={16} />} Holographic
                </button>
              </div>
            </div>
            
            <div className="control-group">
              <div className="upload-zone">
                <UploadCloud size={32} className="upload-icon" />
                <p>Drag and drop your logo</p>
                <span className="text-secondary" style={{fontSize: '0.85rem'}}>SVG, PNG, JPG (Max 5MB)</span>
              </div>
            </div>
            
            <button className="btn btn-primary w-full" style={{width: '100%', marginTop: '24px'}}>
              <span>Generate Quote</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Customizer;
