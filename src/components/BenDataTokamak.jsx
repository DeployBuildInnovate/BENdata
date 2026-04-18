import React from 'react';

export default function BenDataTokamak() {
  return (
    <section
      style={{
        maxWidth: 900,
        margin: '4rem auto',
        padding: '2rem',
        backgroundColor: 'rgba(15, 8, 30, 0.85)',
        borderRadius: '16px',
        color: 'white',
        fontFamily: 'sans-serif',
        display: 'flex',
        gap: '2rem',
        alignItems: 'center',
      }}
    >
      {/* Left: Image */}
      <div style={{ flex: '0 0 45%', borderRadius: '12px', overflow: 'hidden' }}>
        <img
          src="/tokamak.png"
          alt="B-EN Data Tokamak"
          style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
        />
      </div>

      {/* Right: Text */}
      <div
        style={{
          flex: '1 1 55%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
    
        <h3 style={{ fontSize: '1.6rem', marginBottom: '0.5rem', textAlign: 'left' }}>RLHF</h3>

        <p
          style={{
            fontSize: '1.1rem',
            opacity: 0.8,
            lineHeight: 1.5,
            marginBottom: '1.5rem',
            textAlign: 'left',
          }}
        >
         B-EN’s Data Tokamak is a data engine that integrates world-class generative models with advanced RLHF workflows to generate, align, and evaluate data at scale — safely, transparently, and with purpose.

        </p>

        <button
          style={{
            backgroundColor: '#006400', // dark green
            padding: '12px 28px',
            border: 'none',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '700',
            fontSize: '1.1rem',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
            alignSelf: 'center', // centre button horizontally
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#004d00')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#006400')}
          onClick={() => alert('Discover B-EN Data Tokamak')}
        >
          Discover B-EN Data Tokamak →
        </button>
      </div>
    </section>
  );
}