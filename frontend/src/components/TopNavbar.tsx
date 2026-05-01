import React from 'react';
import { Search, Bell, ChevronDown, User, LogOut, Settings, Menu } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import '../styles/TopNavbar.css';

interface TopNavbarProps {
  userName: string;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  onProfileClick: () => void;
  onLogout: () => void;
  onSettingsClick: () => void;
  onToggleSidebar: () => void;
  searchTerm: string;
  onSearch: (term: string) => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({ 
  userName, 
  theme, 
  toggleTheme, 
  onProfileClick,
  onLogout,
  onSettingsClick,
  onToggleSidebar,
  searchTerm,
  onSearch
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);

  return (
    <header className="navbar glass">
      <div className="navbar-left" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button className="menu-btn mobile-only" onClick={onToggleSidebar} style={{ color: 'var(--foreground)' }}>
          <Menu size={24} />
        </button>
        <div className="search-bar">
          <Search size={18} color="#94a3b8" />
          <input 
            type="text" 
            placeholder="Search tasks, projects..." 
            value={searchTerm}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="navbar-actions">
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        
        <button className="notification-btn">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="user-profile-container" style={{ position: 'relative' }}>
          <div className="user-profile" onClick={() => setIsDropdownOpen(!isDropdownOpen)} style={{ cursor: 'pointer' }}>
            <div className="user-avatar">
              {userName.charAt(0)}
            </div>
            <div className="user-info">
              <span>{userName}</span>
            </div>
            <ChevronDown size={16} color="#64748b" style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
          </div>

          {isDropdownOpen && (
            <div className="dropdown-menu glass animate-fadeIn" style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              marginTop: '0.75rem',
              width: '200px',
              borderRadius: '12px',
              padding: '0.5rem',
              zIndex: 100,
              border: '1px solid var(--glass-border)',
              background: 'var(--card-bg)'
            }}>
              <button className="dropdown-item" onClick={() => { onProfileClick(); setIsDropdownOpen(false); }}>
                <User size={18} />
                <span>My Profile</span>
              </button>
              <button className="dropdown-item" onClick={() => { onSettingsClick(); setIsDropdownOpen(false); }}>
                <Settings size={18} />
                <span>Settings</span>
              </button>
              <div style={{ height: '1px', background: 'var(--glass-border)', margin: '0.5rem 0' }} />
              <button className="dropdown-item" onClick={onLogout} style={{ color: '#f43f5e' }}>
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
