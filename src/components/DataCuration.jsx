import React from 'react';

export default function DataCurationCard() {
  return (
    <section
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(15, 8, 30, 0.7)', // dark purple translucent
        borderRadius: '16px',
        padding: '3rem 4rem',
        margin: '4rem auto',
        maxWidth: '900px',
        color: 'white',
        fontFamily: 'sans-serif',
        boxShadow: '0 0 20px rgba(15, 8, 30, 0.9)',
        gap: '2rem',
      }}
    >
      {/* Left content */}
      <div style={{ maxWidth: '50%' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Data Curation</h2>
        <p style={{ fontSize: '1.25rem', opacity: 0.7, marginBottom: '1.5rem' }}>
          Unearth the most valuable data by intelligently managing your dataset.
        </p>

        <p style={{ fontSize: '1.1rem', opacity: 0.8, lineHeight: 1.6, marginBottom: '2rem' }}>
          B-EN's suite of dataset management, testing, model evaluation, and model comparison tools enable you to “label what matters.” Maximise the value of your labelling budget by identifying the highest value data to label, even without ground truth labels.
        </p>

        <button
          style={{
            marginTop: '2rem',
            padding: '12px 28px',
            backgroundColor: '#006400',  // dark green
            border: 'none',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '700',
            fontSize: '1.1rem',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
          }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#004d00')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#006400')}
          onClick={() => alert('Curate My Data clicked')}
        >
          Curate My Data →
        </button>
      </div>

      {/* Right image */}
      <div
        style={{
          width: '45%',
          height: '300px',
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '16px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          userSelect: 'none',
          overflow: 'hidden',
        }}
      >
        <img
          src="/neural_net.png"  // Replace with your actual image path
          alt="Data Curation Visualization"
          style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
        />
      </div>
    </section>
  );
}