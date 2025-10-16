import React from 'react';
import '../styles/Header.css';

const Header = () => {
  return (
    <header className="header-container">
      <div className="logo-section">
        <div className="logo-icon">
          <span className="plus-symbol">+</span>
        </div>
        <h1 className="logo-text">Jarurat Care</h1>
      </div>
      <p className="tagline">Caring for your health, every step of the way</p>
    </header>
  );
};

export default Header;
