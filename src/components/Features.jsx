import React from 'react';

const featuresList = [
  {
    title: 'Advanced Model Integration',
    description:
      'Seamlessly connect and integrate with a wide range of AI models including open-source and proprietary platforms for maximum flexibility.',
  },
  {
    title: 'Robust Data Management',
    description:
      'Efficiently manage and curate your datasets to ensure your models are powered by the highest quality, most relevant data.',
  },
  {
    title: 'Custom AI Solutions',
    description:
      'Build tailored generative AI applications that align perfectly with your business objectives and operational workflows.',
  },
  {
    title: 'Security, CSR and Compliance',
    description:
      'Maintain ethical and enterprise-grade security standards ensuring your data and AI processes meet compliance and CSR requirements.',
  },
];

export default function Features() {
  return (
    <section
      style={{
        maxWidth: 1000,
        margin: '4rem auto',
        padding: '0 1rem',
        color: 'white',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)', // fixed 2 columns
          gap: '2rem',
        }}
      >
        {featuresList.map(({ title, description }) => (
          <div
            key={title}
            style={{
              backgroundColor: 'rgba(15, 8, 30, 0.7)',
              borderRadius: '16px',
              padding: '2rem',
              boxShadow: '0 0 20px rgba(15, 8, 30, 0.8)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              height: '100%',
            }}
          >
            <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>{title}</h3>
            <p style={{ fontSize: '1rem', opacity: 0.8, lineHeight: 1.5 }}>{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}