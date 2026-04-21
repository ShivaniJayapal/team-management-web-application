import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './MemberDetailsPage.css';

const BACKEND_URL = 'http://localhost:5000';

const MemberDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const res = await axios.get(`/api/members/${id}`);
        setMember(res.data.data);
      } catch (err) {
        setError(
          err.response?.status === 404
            ? 'Member not found.'
            : 'Failed to load member details. Is the backend running?'
        );
      } finally {
        setLoading(false);
      }
    };
    fetchMember();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this member?')) return;
    try {
      await axios.delete(`/api/members/${id}`);
      navigate('/members');
    } catch (err) {
      alert('Failed to delete member.');
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="details-page">
        <div className="loading">Loading member details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="details-page">
        <Link to="/members" className="back-link">← Back to Members</Link>
        <div className="alert alert-error" style={{ marginTop: '1rem' }}>{error}</div>
      </div>
    );
  }

  const initials = member.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="details-page">
      <Link to="/members" className="back-link">← Back to Members</Link>

      <div className="details-layout">
        {/* Left panel */}
        <div className="details-sidebar">
          <div className="card sidebar-card">
            <div className="profile-avatar">
              {member.profileImage ? (
                <img
                  src={`${BACKEND_URL}/uploads/${member.profileImage}`}
                  alt={member.name}
                />
              ) : (
                <div className="avatar-initials-lg">{initials}</div>
              )}
            </div>

            <h2 className="profile-name">{member.name}</h2>
            <span className="profile-role">{member.role}</span>

            {member.department && (
              <p className="profile-dept">🏫 {member.department}</p>
            )}

            <div className="profile-actions">
              <Link to="/add-member" className="btn btn-primary btn-block">
                + Add New Member
              </Link>
              <button
                className="btn btn-danger btn-block"
                onClick={handleDelete}
              >
                🗑 Delete Member
              </button>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="details-main">
          <div className="card details-card">
            <h3 className="section-title">Contact Information</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-label">Email</span>
                <a href={`mailto:${member.email}`} className="detail-value link">
                  {member.email}
                </a>
              </div>
              {member.phone && (
                <div className="detail-item">
                  <span className="detail-label">Phone</span>
                  <span className="detail-value">{member.phone}</span>
                </div>
              )}
              {member.department && (
                <div className="detail-item">
                  <span className="detail-label">Department</span>
                  <span className="detail-value">{member.department}</span>
                </div>
              )}
              <div className="detail-item">
                <span className="detail-label">Role</span>
                <span className="detail-value">{member.role}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Member Since</span>
                <span className="detail-value">{formatDate(member.createdAt)}</span>
              </div>
            </div>
          </div>

          {member.bio && (
            <div className="card details-card">
              <h3 className="section-title">About</h3>
              <p className="bio-text">{member.bio}</p>
            </div>
          )}

          <div className="card details-card api-info-card">
            <h3 className="section-title">API Reference</h3>
            <div className="api-endpoints">
              <div className="api-row">
                <span className="method get">GET</span>
                <code>/api/members</code>
                <span className="api-desc">All members</span>
              </div>
              <div className="api-row">
                <span className="method get">GET</span>
                <code>/api/members/{member._id}</code>
                <span className="api-desc">This member</span>
              </div>
              <div className="api-row">
                <span className="method post">POST</span>
                <code>/api/members</code>
                <span className="api-desc">Add member</span>
              </div>
              <div className="api-row">
                <span className="method delete">DEL</span>
                <code>/api/members/:id</code>
                <span className="api-desc">Delete member</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberDetailsPage;
