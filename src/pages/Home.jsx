import React from 'react';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="hero-title">Welcome to Jarurat Care</h1>
        <p className="hero-subtitle">
          Your trusted partner in managing patient records efficiently
        </p>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📋</div>
            <h3>Patient Management</h3>
            <p>Easily manage and track patient records in one place</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Quick Search</h3>
            <p>Find patient information instantly with our search feature</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Responsive Design</h3>
            <p>Access patient records from any device, anywhere</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
