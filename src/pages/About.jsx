import React from 'react';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1>About Jarurat Care</h1>
        <p className="about-intro">
          Jarurat Care is a modern patient records management system designed 
          to streamline healthcare administration and improve patient care delivery.
        </p>
        
        <div className="mission-section">
          <h2>Our Mission</h2>
          <p>
            To provide healthcare professionals with intuitive tools that simplify 
            patient record management, allowing them to focus on what matters most - 
            patient care.
          </p>
        </div>

        <div className="features-section">
          <h2>Key Features</h2>
          <ul>
            <li>Comprehensive patient record management</li>
            <li>Fast and efficient search capabilities</li>
            <li>Secure data storage and handling</li>
            <li>Responsive design for all devices</li>
            <li>Easy-to-use interface</li>
          </ul>
        </div>

        <div className="contact-section">
          <h2>Contact Us</h2>
          <p>Email: support@jaruratcare.com</p>
          <p>Phone: +91 1800 123 4567</p>
        </div>
      </div>
    </div>
  );
};

export default About;
