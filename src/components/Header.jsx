import React from 'react';

export default function Header() {
  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        backgroundColor: 'rgba(0, 10, 0, 0.95)', // darker green, more blackish translucent
        color: 'white',
        fontFamily: 'sans-serif',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        zIndex: 1000,
        boxShadow: '0 2px 4px rgba(0,0,0,0.7)',
      }}
    >
      <div style={{ fontWeight: '700', fontSize: '1.5rem' }}>
        B-EN <sup style={{ fontSize: '0.7rem', verticalAlign: 'super', opacity: 0.6 }}>&#946;</sup>
      </div>
      <nav>
        <ul
          style={{
            listStyle: 'none',
            display: 'flex',
            gap: '1.5rem',
            margin: 0,
            padding: 0,
          }}
        >
          <li>
            <a href="#hero" style={{ color: 'white', textDecoration: 'none' }}>
              Home
            </a>
          </li>
          <li>
            <a href="#partners" style={{ color: 'white', textDecoration: 'none' }}>
              Partners
            </a>
          </li>
          <li>
            <a href="#features" style={{ color: 'white', textDecoration: 'none' }}>
              Features
            </a>
          </li>
          <li>
            <a href="#contact" style={{ color: 'white', textDecoration: 'none' }}>
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}