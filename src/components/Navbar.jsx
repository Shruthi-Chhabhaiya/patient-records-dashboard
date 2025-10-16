import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li className="nav-item">
          <Link 
            to="/" 
            className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
          >
            Home
          </Link>
        </li>
        <li className="nav-item">
          <Link 
            to="/patients" 
            className={location.pathname === '/patients' ? 'nav-link active' : 'nav-link'}
          >
            Patients
          </Link>
        </li>
        <li className="nav-item">
          <Link 
            to="/about" 
            className={location.pathname === '/about' ? 'nav-link active' : 'nav-link'}
          >
            About
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
