import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">⚡</span>
          <span className="brand-text">TeamHub</span>
        </Link>
        <div className="navbar-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            Home
          </Link>
          <Link to="/members" className={`nav-link ${location.pathname === '/members' ? 'active' : ''}`}>
            Members
          </Link>
          <Link to="/add-member" className="nav-cta">
            + Add Member
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
