import React, { useState } from 'react';
import { Settings, User, Bell, Shield, Moon, Palette, Save } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { userService } from '../services/userService';
import '../styles/Dashboard.css';

interface SettingsPageProps {
  userData: any;
  theme: string;
  toggleTheme: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ userData, theme, toggleTheme }) => {
  const [name, setName] = useState(userData?.fullName || '');
  const [location, setLocation] = useState(userData?.location || '');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await userService.updateProfile({ fullName: name, location });
      toast.success('Profile updated successfully!');
    } catch (err: any) {
      toast.error('Failed to update profile: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="projects-page dashboard">
      <div className="welcome-section">
        <div className="welcome-text">
          <h1>Settings</h1>
          <p>Manage your account and application preferences.</p>
        </div>
      </div>

      <div className="settings-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', marginTop: '1rem' }}>
        {/* Profile Section */}
        <div className="project-item glass" style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <div className="project-icon" style={{ backgroundColor: '#3b82f620', color: '#3b82f6' }}>
              <User size={24} />
            </div>
            <h2 style={{ margin: 0 }}>Profile Settings</h2>
          </div>

          <div className="modal-form" style={{ width: '100%' }}>
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                placeholder="Your Name"
              />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input 
                type="text" 
                value={location} 
                onChange={(e) => setLocation(e.target.value)} 
                placeholder="e.g. San Francisco, CA"
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" value={userData?.email || ''} disabled style={{ opacity: 0.6, cursor: 'not-allowed' }} />
            </div>
            <button className="submit-btn" onClick={handleSave} disabled={isSaving}>
              <Save size={18} />
              <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="project-item glass" style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <div className="project-icon" style={{ backgroundColor: '#a855f720', color: '#a855f7' }}>
              <Palette size={24} />
            </div>
            <h2 style={{ margin: 0 }}>Preferences</h2>
          </div>

          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ margin: 0 }}>Theme Mode</h4>
                <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b' }}>Switch between dark and light mode</p>
              </div>
              <button className="filter-btn" onClick={toggleTheme} style={{ padding: '0.5rem 1rem' }}>
                {theme === 'dark' ? <Moon size={18} /> : <Palette size={18} />}
                <span style={{ marginLeft: '0.5rem' }}>{theme === 'dark' ? 'Dark' : 'Light'}</span>
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ margin: 0 }}>Email Notifications</h4>
                <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b' }}>Receive updates on task assignments</p>
              </div>
              <div style={{ width: '40px', height: '20px', background: '#22c55e', borderRadius: '10px', position: 'relative' }}>
                <div style={{ width: '16px', height: '16px', background: 'white', borderRadius: '50%', position: 'absolute', right: '2px', top: '2px' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
