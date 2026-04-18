import React from 'react';

export default function BEnDataTokamakHero() {
  return (
    <section
      style={{
        textAlign: 'center',
        padding: '6rem 1rem',
        color: 'white',
        fontFamily: 'sans-serif',
        maxWidth: 900,
        margin: '0 auto',
      }}
    >
      <button
        style={{
          backgroundColor: 'transparent',
          border: '2px solid #006400',
          color: '#006400',  // dark green
          borderRadius: '20px',
          padding: '10px 24px',
          fontWeight: '600',
          fontSize: '1rem',
          letterSpacing: '0.1em',
          cursor: 'pointer',
          marginBottom: '2rem',
          textTransform: 'uppercase',
        }}
        onClick={() => alert('Build AI clicked')}
      >
        Build AI
      </button>

      <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
        B-EN Data Tokamak
      </h1>

      <p style={{ fontSize: '1.3rem', opacity: 0.7, maxWidth: 600, margin: '0 auto' }}>
        For AI teams, B-EN Data Tokamak improves your models by optimising and refining your data. A data engine to power the future.
      </p>
    </section>
  );
}