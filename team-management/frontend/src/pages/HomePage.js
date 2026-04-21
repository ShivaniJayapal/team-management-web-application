import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-badge">SRM Institute of Science and Technology</div>
        <h1 className="hero-title">
          Student Team<br />
          <span className="gradient-text">Members Hub</span>
        </h1>
        <p className="hero-subtitle">
          Manage your project team efficiently — add members, view profiles,
          and keep everyone's info organized in one place.
        </p>

        <div className="hero-actions">
          <Link to="/add-member" className="btn btn-primary btn-lg">
            <span>➕</span> Add Member
          </Link>
          <Link to="/members" className="btn btn-secondary btn-lg">
            <span>👥</span> View Members
          </Link>
        </div>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">👤</div>
          <h3>Add Members</h3>
          <p>Register new team members with their name, role, email, and profile photo.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📋</div>
          <h3>View All Members</h3>
          <p>Browse all registered members in a clean card layout with quick access to details.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔍</div>
          <h3>Member Details</h3>
          <p>Click any member to view their full profile — bio, contact info, and more.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <h3>Real-time Data</h3>
          <p>Backed by MongoDB, all changes persist and sync instantly across the application.</p>
        </div>
      </div>

      <div className="tech-stack">
        <p className="tech-label">Built with</p>
        <div className="tech-badges">
          <span className="tech-badge react">React.js</span>
          <span className="tech-badge node">Node.js</span>
          <span className="tech-badge express">Express</span>
          <span className="tech-badge mongo">MongoDB</span>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
