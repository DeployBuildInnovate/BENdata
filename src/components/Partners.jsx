import React from 'react';

const partners = [
  { name: "OpenAI", logo: "/openai.png", link: "#" },
  { name: "Adept", logo: "/adept.png", link: "#" },
  { name: "Meta", logo: "/meta.png", link: "#" },
  { name: "Cohere", logo: "/cohere.png", link: "#" },
  { name: "Anthropic", logo: "/anthropic.png", link: "#" },
];

export default function PartnersBar() {
  return (
    <section
      style={{
        backgroundColor: 'black',
        color: 'white',
        padding: '1rem 0',
        borderTop: '1px solid #222',
        borderBottom: '1px solid #222',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '1.5rem',
        fontFamily: 'sans-serif',
        fontSize: '1rem',
        userSelect: 'none',
        flexWrap: 'nowrap',
        overflowX: 'auto',
      }}
    >
      {partners.map(({ name, logo, link }) => (
        <a
          key={name}
          href={link}
          aria-label={`Visit ${name} website`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '12px',
            padding: '1rem 2rem',
            color: 'white',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: '150px',
            boxShadow: '0 0 8px rgba(0,0,0,0.7)',
            transition: 'background-color 0.3s ease',
          }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)')}
        >
          {name}
        </a>
      ))}
    </section>
  );
}