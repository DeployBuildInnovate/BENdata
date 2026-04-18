import React from 'react';

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: '#2b2b2b', // Dark grey
        color: 'white',
        padding: '3rem 1rem',
        fontFamily: 'sans-serif',
        textAlign: 'center',
        marginTop: '4rem',
      }}
    >
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        {/* Navigation Links */}
        <nav style={{ marginBottom: '1.5rem' }}>
          <a
            href="#"
            style={{
              color: 'white',
              textDecoration: 'none',
              margin: '0 1rem',
              fontWeight: '600',
            }}
          >
            Home
          </a>
          <a
            href="#"
            style={{
              color: 'white',
              textDecoration: 'none',
              margin: '0 1rem',
              fontWeight: '600',
            }}
          >
            Features
          </a>
          <a
            href="#"
            style={{
              color: 'white',
              textDecoration: 'none',
              margin: '0 1rem',
              fontWeight: '600',
            }}
          >
            Partners
          </a>
          <a
            href="#"
            style={{
              color: 'white',
              textDecoration: 'none',
              margin: '0 1rem',
              fontWeight: '600',
            }}
          >
            Contact
          </a>
        </nav>

        {/* Contact Info */}
        <p style={{ fontSize: '0.9rem', opacity: 0.6, marginBottom: '1rem' }}>
          © {new Date().getFullYear()} B-EN Data Platform. All rights reserved.
        </p>
        <p style={{ fontSize: '0.9rem', opacity: 0.6 }}>
          Contact us at{' '}
          <a href="mailto:info@b-en.com" style={{ color: '#4caf50', textDecoration: 'underline' }}>
            info@b-en.io
          </a>
        </p>
      </div>
    </footer>
  );
}