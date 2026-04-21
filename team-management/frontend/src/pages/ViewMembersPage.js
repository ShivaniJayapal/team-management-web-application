import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './ViewMembersPage.css';

const BACKEND_URL = 'http://localhost:5000';

const MemberCard = ({ member, onDelete }) => {
  const initials = member.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="member-card">
      <div className="member-card-top">
        <div className="member-avatar">
          {member.profileImage ? (
            <img
              src={`${BACKEND_URL}/uploads/${member.profileImage}`}
              alt={member.name}
            />
          ) : (
            <div className="avatar-initials">{initials}</div>
          )}
        </div>
        <div className="member-info">
          <h3 className="member-name">{member.name}</h3>
          <span className="member-role">{member.role}</span>
        </div>
      </div>

      <div className="member-meta">
        {member.department && (
          <p className="meta-item">
            <span>🏫</span> {member.department}
          </p>
        )}
        <p className="meta-item email">
          <span>✉️</span> {member.email}
        </p>
      </div>

      <div className="member-card-actions">
        <Link to={`/members/${member._id}`} className="btn btn-secondary btn-sm">
          View Details
        </Link>
        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(member._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

const ViewMembersPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMembers = async () => {
    try {
      const res = await axios.get('/api/members');
      setMembers(res.data.data);
    } catch (err) {
      setError('Could not fetch members. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this member?')) return;
    try {
      await axios.delete(`/api/members/${id}`);
      setMembers(members.filter(m => m._id !== id));
    } catch (err) {
      alert('Failed to delete member.');
    }
  };

  return (
    <div className="view-members-page">
      <div className="page-header">
        <div className="header-row">
          <div>
            <h1>Team Members</h1>
            <p>{members.length} member{members.length !== 1 ? 's' : ''} registered</p>
          </div>
          <Link to="/add-member" className="btn btn-primary">+ Add Member</Link>
        </div>
      </div>

      {loading && (
        <div className="loading">
          <span>Loading members...</span>
        </div>
      )}

      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && members.length === 0 && (
        <div className="empty-state">
          <span style={{ fontSize: '3rem' }}>👥</span>
          <h3>No members yet</h3>
          <p>Add your first team member to get started.</p>
          <Link to="/add-member" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            + Add Member
          </Link>
        </div>
      )}

      {!loading && members.length > 0 && (
        <div className="members-grid">
          {members.map(member => (
            <MemberCard key={member._id} member={member} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewMembersPage;
