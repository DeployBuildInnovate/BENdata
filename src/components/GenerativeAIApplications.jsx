import React from 'react';

export default function GenerativeAIApplications() {
  return (
    <section
      style={{
        maxWidth: 1000,
        margin: '4rem auto',
        color: 'white',
        fontFamily: 'sans-serif',
        padding: '0 1rem',
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '2.8rem', fontWeight: '700', marginBottom: '0.5rem' }}>
          Generative AI Applications
        </h2>
        <p style={{ fontSize: '1.2rem', opacity: 0.7, maxWidth: 700, margin: '0 auto' }}>
          Easily apply AI to your most challenging use cases with pre-built applications that harness the power of customized LLMs.
        </p>
      </div>

      {/* Cards container */}
      <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        {/* Card 1 */}
        <div
          style={{
            backgroundColor: 'rgba(15, 8, 30, 0.7)',
            borderRadius: 16,
            boxShadow: '0 0 20px rgba(15,8,30,0.8)',
            flex: '1 1 450px',
            maxWidth: 450,
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            color: 'white',
          }}
        >
          <small style={{ letterSpacing: '0.1em', opacity: 0.6, marginBottom: '1rem' }}>
            B-EN ALINSKY AI
          </small>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>
            AI-Powered Decision-Making for Non-Profits
          </h3>
          <p style={{ flexGrow: 1, opacity: 0.8 }}>
            AI-powered decision-making support: plan, analyse, and act with precision.
          </p>
          <div
            style={{
              marginTop: '2rem',
              height: 240,
              borderRadius: 12,
              overflow: 'hidden',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
            }}
          >
            <img
              src="/ai_ngo.png"
              alt="Non-Profit AI Application"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>

        {/* Card 2 */}
        <div
          style={{
            backgroundColor: 'rgba(15, 8, 30, 0.7)',
            borderRadius: 16,
            boxShadow: '0 0 20px rgba(15,8,30,0.8)',
            flex: '1 1 450px',
            maxWidth: 450,
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            color: 'white',
          }}
        >
          <small style={{ letterSpacing: '0.1em', opacity: 0.6, marginBottom: '1rem' }}>
            B-EN GENAI PLATFORM
          </small>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>
            AI for the Enterprise
          </h3>
          <p style={{ flexGrow: 1, opacity: 0.8 }}>
            Transform your data into customized enterprise-ready Generative AI applications.
          </p>
          <div
            style={{
              marginTop: '2rem',
              height: 240,
              borderRadius: 12,
              overflow: 'hidden',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
            }}
          >
            <img
              src="/enterprise_genai.png"
              alt="Enterprise AI Application"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}