import React from 'react';
import { User, Mail, Shield, Calendar, MapPin, Edit2 } from 'lucide-react';
import '../styles/Profile.css';

interface ProfileProps {
  userData: {
    fullName: string;
    email: string;
    role: string;
    location?: string;
    joinDate?: string;
  };
  onRoleChange: (role: string) => void;
}

export const Profile: React.FC<ProfileProps> = ({ userData, onRoleChange }) => {
  return (
    <div className="profile-container">
      <div className="profile-header glass">
        <div className="profile-cover"></div>
        <div className="profile-info-main">
          <div className="profile-avatar-large">
            {userData.fullName.charAt(0)}
          </div>
          <div className="profile-title">
            <h1>{userData.fullName}</h1>
            <div className="role-section">
              <p className="role-badge">{userData.role.toUpperCase()}</p>
              <select 
                className="role-selector-dev"
                value={userData.role}
                onChange={(e) => onRoleChange(e.target.value)}
              >
                <option value="member">Member</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>
          <button className="edit-profile-btn">
            <Edit2 size={18} />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>

      <div className="profile-content-grid">
        <div className="profile-card glass">
          <h3>Personal Information</h3>
          <div className="info-list">
            <div className="info-item">
              <Mail size={20} />
              <div>
                <label>Email Address</label>
                <p>{userData.email}</p>
              </div>
            </div>
            <div className="info-item">
              <Shield size={20} />
              <div>
                <label>Account Role</label>
                <p>{userData.role}</p>
              </div>
            </div>
            <div className="info-item">
              <MapPin size={20} />
              <div>
                <label>Location</label>
                <p>{userData.location || 'Not set'}</p>
              </div>
            </div>
            <div className="info-item">
              <Calendar size={20} />
              <div>
                <label>Member Since</label>
                <p>{userData.joinDate || 'April 2024'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-card glass">
          <h3>Work Statistics</h3>
          <div className="stats-mini-grid">
            <div className="mini-stat">
              <span className="stat-value">24</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="mini-stat">
              <span className="stat-value">142</span>
              <span className="stat-label">Tasks Done</span>
            </div>
            <div className="mini-stat">
              <span className="stat-value">98%</span>
              <span className="stat-label">Efficiency</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
