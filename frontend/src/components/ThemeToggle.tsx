import React from 'react';
import { Sun, Moon } from 'lucide-react';
import '../styles/ThemeToggle.css';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, toggleTheme }) => {
  return (
    <button 
      className={`theme-toggle-btn ${theme}`} 
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      <div className="toggle-track">
        <div className="toggle-thumb">
          {theme === 'light' ? (
            <Sun size={16} className="sun-icon" />
          ) : (
            <Moon size={16} className="moon-icon" />
          )}
        </div>
      </div>
    </button>
  );
};
