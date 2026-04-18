import React from 'react';

export default function GenerativeAIArchitectureHero() {
  return (
    <section style={{
      textAlign: 'center',
      padding: '6rem 2rem',
      color: 'white',
      fontFamily: 'sans-serif',
      maxWidth: 900,
      margin: '0 auto',
      userSelect: 'none',
    }}>
      <div style={{
        display: 'inline-block',
        backgroundColor: '#006400', // dark green
        borderRadius: '9999px',
        padding: '0.5rem 1.5rem',
        fontSize: '0.9rem',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        marginBottom: '1.5rem',
        color: 'white',
      }}>
        AI for the NGO
      </div>

      <h1 style={{
        fontSize: '3.5rem',
        fontWeight: '600',
        lineHeight: 1.1,
        marginBottom: '1.5rem',
        userSelect: 'text',
      }}>
        Generative AI Architecture
      </h1>

      <p style={{
        fontSize: '1.2rem',
        opacity: 0.7,
        maxWidth: 600,
        margin: '0 auto 2rem auto',
        lineHeight: 1.5,
      }}>
        Whether you’re building your own models or applying foundation models to your enterprise, data remains the biggest bottleneck to AI.
      </p>

      <button
        style={{
          backgroundColor: '#006400', // dark green
          border: 'none',
          borderRadius: 8,
          color: 'white',
          padding: '12px 24px',
          fontWeight: '600',
          fontSize: '1rem',
          cursor: 'pointer',
          userSelect: 'none',
          transition: 'background-color 0.3s ease',
        }}
        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#004d00'} // even darker green
        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#006400'}
      >
        Book a Demo →
      </button>
    </section>
  );
}