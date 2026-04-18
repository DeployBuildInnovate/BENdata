import React from 'react';

export default function DataLabelingCard() {
  return (
    <section
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(15, 8, 30, 0.7)', // dark purple translucent background
        borderRadius: '16px',
        padding: '3rem 4rem',
        margin: '4rem auto',
        maxWidth: '900px',
        color: 'white',
        fontFamily: 'sans-serif',
        boxShadow: '0 0 20px rgba(15, 8, 30, 0.9)', // subtle purple glow
        gap: '2rem',
      }}
    >
      {/* Left content */}
      <div style={{ maxWidth: '50%' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Data Labeling</h2>
        <p style={{ fontSize: '1.25rem', opacity: 0.7, marginBottom: '1.5rem' }}>
          The best quality data to fuel the best performing models
        </p>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '1rem', fontSize: '1rem', marginBottom: '1.5rem', opacity: 0.6 }}>
          <div style={{
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.5)',
            backgroundColor: 'rgba(121, 63, 176, 0.7)',
            cursor: 'pointer',
            userSelect: 'none',
            fontWeight: '600',
          }}>
            3D
          </div>
          <div>Image</div>
          <div>Mapping</div>
          <div>Text</div>
          <div>Audio</div>
        </div>

        <p style={{ fontSize: '1.1rem', opacity: 0.8, lineHeight: 1.6 }}>
          B-EN aims to lead the data labeling industry by combining AI-based techniques with human-in-the-loop, delivering labelled data at unprecedented quality and efficiency.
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
          onClick={() => alert('Label My Data clicked')}
        >
          Label My Data →
        </button>
      </div>

      {/* Right visualization with actual image */}
      <div
        style={{
          width: '45%',
          height: '300px',
          borderRadius: '16px',
          overflow: 'hidden',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          userSelect: 'none',
        }}
      >
        <img
          src="/data_labelling.png"
          alt="Data Labeling Visualization"
          style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
        />
      </div>
    </section>
  );
}