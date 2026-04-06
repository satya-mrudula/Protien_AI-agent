import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero-section container section-margin animate-fade-in">
      <div className="hero-content">
        <div className="badge glass-panel">DeepMind Technology</div>
        <h1 className="hero-title">
          Unraveling the Mysteries of <br />
          <span className="gradient-text">Protein Folding</span>
        </h1>
        <p className="hero-subtitle">
          AlphaFold represents a spectacular leap forward in AI. By predicting 3D structures of proteins from their amino acid sequences, we've solved a 50-year-old grand challenge in biology.
        </p>
        <div className="hero-actions">
          <a href="#agent" className="btn btn-primary glow-effect">Talk to the Agent</a>
          <a href="#knowledge" className="btn btn-secondary">Explore the Impact</a>
        </div>
      </div>
      <div className="hero-visual">
         {/* Abstract representation of protein folding */}
         <div className="folding-animation glass-panel">
            <div className="strand s1"></div>
            <div className="strand s2"></div>
            <div className="strand s3"></div>
            <div className="nodes">
               <span className="node n1"></span>
               <span className="node n2"></span>
               <span className="node n3"></span>
            </div>
         </div>
      </div>
    </section>
  );
}
