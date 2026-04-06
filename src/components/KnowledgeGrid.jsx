import React from 'react';
import './KnowledgeGrid.css';

const data = [
  {
    title: 'Drug Discovery',
    description: 'AlphaFold accelerates the identification of protein targets, shaving years off the initial phases of pharmaceutical development.',
    icon: '💊',
    span: 'col-span-2'
  },
  {
    title: 'Understanding Disease',
    description: 'By predicting structures of mutated proteins, we can understand the molecular basis of diseases like Alzheimer\'s and cancer.',
    icon: '🧬',
    span: 'col-span-1'
  },
  {
    title: 'Green Tech',
    description: 'Designing novel enzymes that can break down plastic waste or capture carbon efficiently.',
    icon: '🍃',
    span: 'col-span-1'
  },
  {
    title: 'Agricultural Impact',
    description: 'Understanding plant proteins to engineer crops that are more resilient to climate change and disease.',
    icon: '🌾',
    span: 'col-span-2'
  }
];

export default function KnowledgeGrid() {
  return (
    <section id="knowledge" className="knowledge-section container section-margin">
      <div className="section-header">
        <h2 className="section-title">Global <span className="gradient-text">Impact</span></h2>
        <p className="section-subtitle">How solving protein folding changes the world.</p>
      </div>
      <div className="bento-grid">
        {data.map((item, index) => (
          <div key={index} className={`bento-card glass-panel ${item.span}`}>
            <div className="card-icon">{item.icon}</div>
            <h3 className="card-title">{item.title}</h3>
            <p className="card-description">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
