import React from 'react';

export default function HeroBottom() {
  return (
    <section style={{ textAlign: 'center', padding: '4rem 2rem', fontFamily: 'sans-serif', color: 'white' }}>
      <h2
        style={{
          fontSize: '2.5rem',
          fontWeight: '700',
          marginBottom: '1rem',
          background: 'linear-gradient(90deg, #4caf50 25%, #80e27e 50%, #4caf50 75%)',
          backgroundSize: '200% 100%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          animation: 'shimmer 3s infinite',
          display: 'inline-block',
          letterSpacing: '0.05em',
        }}
      >
        Cross the new horizon with B-EN
      </h2>

      <p style={{ fontSize: '1.2rem', opacity: 0.75, maxWidth: 700, margin: '0 auto 2rem auto' }}>
        B-EN’s cutting-edge Generative AI platform transforms your enterprise data into bespoke business-ready applications, empowering smarter decisions and innovation for the common good.
      </p>

      <div style={{ display: 'inline-flex', gap: '1rem' }}>
        <button
          style={{
            padding: '12px 28px',
            backgroundColor: '#006400',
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
          onClick={() => alert('Explore B-EN')}
        >
          Explore B-EN →
        </button>

        <button
          style={{
            padding: '12px 28px',
            backgroundColor: 'transparent',
            border: '2px solid white',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '700',
            fontSize: '1.1rem',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease, color 0.3s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.backgroundColor = 'white';
            e.currentTarget.style.color = 'black';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = 'white';
          }}
          onClick={() => alert('Contact Sales')}
        >
          Contact Sales →
        </button>
      </div>

      <style>{`
        @keyframes shimmer {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }
      `}</style>
    </section>
  );
}