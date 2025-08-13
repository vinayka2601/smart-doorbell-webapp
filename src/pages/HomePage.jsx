import React from 'react';
import './HomePage.css';

export default function HomePage() {
  return (
    <div>
      <nav className="navbar">
        <div className="navbar-logo">
          <i className="fa-solid fa-bell"></i>
          NEXTIN
        </div>
        <div className="navbar-links">
          <a href="/"><i className="fa-solid fa-house"></i> Home</a>
          <a href="/about"><i className="fa-solid fa-circle-info"></i> About</a>
          <a href="/contact"><i className="fa-solid fa-envelope"></i> Contact</a>
          <a href="/login"><i className="fa-solid fa-user"></i> Login</a>
        </div>
      </nav>
      
      {/* Centered heading and subtitle */}
      <div className="center-content">
        <h1 className="home-title">
          <i className="fa-solid fa-door-open"></i> Welcome to Your Digital Doorbell!
        </h1>
        <p className="home-subtitle">
          Experience smart security and instant notifications.<br />
          <span style={{ color: '#041e34ff', fontWeight: 'bold' }}>Your home, your control.</span>
        </p>
      </div>

      <div className="home-buttons">
        <a href="/register"><i className="fa-solid fa-user-plus"></i> Register</a>
        <a href="/user"><i className="fa-solid fa-gauge"></i> User</a>
        <a href="/visitor"><i className="fa-solid fa-gauge"></i> Visitors</a>
      </div>

      <div style={{
        margin: '2rem auto',
        maxWidth: 700,
        background: 'rgba(255,255,255,0.8)',
        borderRadius: 12,
        padding: '1.5rem',
        boxShadow: '0 2px 8px rgba(44,62,80,0.10)'
      }}>
        <h2 style={{ color: '#00bcd4', marginBottom: '1rem' }}>
          <i className="fa-solid fa-wifi"></i> Why Digital Doorbell?
        </h2>
        <ul style={{
          textAlign: 'left',
          fontSize: '1.1rem',
          color: '#333',
          lineHeight: '1.7'
        }}>
          <li><i className="fa-solid fa-bolt"></i> Instant visitor alerts on your phone</li>
          <li><i className="fa-solid fa-lock"></i> Secure QR code access for trusted guests</li>
          <li><i className="fa-solid fa-cloud"></i> Cloud-based logs for every ring</li>
          <li><i className="fa-solid fa-mobile-screen"></i> Control from anywhere, anytime</li>
        </ul>
      </div>
    </div>
  );
}