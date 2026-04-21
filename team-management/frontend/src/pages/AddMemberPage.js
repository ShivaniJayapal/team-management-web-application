import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './AddMemberPage.css';

const AddMemberPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    email: '',
    phone: '',
    department: '',
    bio: '',
  });
  const [profileImage, setProfileImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const validate = () => {
    if (!formData.name.trim()) return 'Name is required.';
    if (!formData.role.trim()) return 'Role is required.';
    if (!formData.email.trim()) return 'Email is required.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) return 'Enter a valid email address.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, val]) => data.append(key, val));
      if (profileImage) data.append('profileImage', profileImage);

      await axios.post('/api/members', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSuccess('Member added successfully! Redirecting...');
      setTimeout(() => navigate('/members'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add member. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-member-page">
      <div className="page-header">
        <Link to="/" className="back-link">← Back</Link>
        <h1>Add New Member</h1>
        <p>Fill in the details to register a new team member.</p>
      </div>

      <div className="form-layout">
        {/* Image Upload Section */}
        <div className="image-upload-section card">
          <div
            className="image-dropzone"
            onClick={() => document.getElementById('profileImageInput').click()}
          >
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="image-preview" />
            ) : (
              <div className="dropzone-placeholder">
                <span className="upload-icon">📷</span>
                <p>Click to upload photo</p>
                <span className="upload-hint">JPG, PNG, WEBP up to 5MB</span>
              </div>
            )}
          </div>
          <input
            type="file"
            id="profileImageInput"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: 'none' }}
          />
          {imagePreview && (
            <button
              type="button"
              className="btn btn-secondary remove-image-btn"
              onClick={() => { setProfileImage(null); setImagePreview(null); }}
            >
              Remove Photo
            </button>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="member-form card">
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Arjun Kumar"
                required
              />
            </div>
            <div className="form-group">
              <label>Role *</label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="e.g. Frontend Developer"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="arjun@example.com"
                required
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Department</label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              placeholder="e.g. School of Computing"
            />
          </div>

          <div className="form-group">
            <label>Bio / About</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="A brief introduction about this member..."
              rows={3}
            />
          </div>

          <div className="form-actions">
            <Link to="/members" className="btn btn-secondary">Cancel</Link>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : '✓ Add Member'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMemberPage;
