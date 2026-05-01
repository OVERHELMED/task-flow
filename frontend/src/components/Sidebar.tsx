import React from 'react';
import { 
  LogOut,
  Zap,
  Layout,
  FolderKanban
} from 'lucide-react';
import type { Project } from '../store/useProjectStore';
import '../styles/Sidebar.css';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  selectedProjectId?: string;
  onProjectSelect: (id: string) => void;
  navItems: Array<{
    id: string;
    label: string;
    icon: any;
  }>;
  projects: Project[];
  onLogout: () => void;
  isOpen?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeView, 
  onViewChange, 
  selectedProjectId,
  onProjectSelect,
  navItems, 
  projects,
  onLogout,
  isOpen
}) => {

  return (
    <aside className={`sidebar glass ${isOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-logo" onClick={() => onViewChange('dashboard')} style={{ cursor: 'pointer' }}>
        <Zap fill="currentColor" size={24} />
        <span>TaskFlow</span>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          <p className="section-title">Menu</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${activeView === item.id ? 'active' : ''}`}
                onClick={() => onViewChange(item.id)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="nav-section">
          <p className="section-title">Projects</p>
          <div className="projects-nav">
            {projects.map((project) => (
              <button
                key={project.id}
                className={`nav-item project-nav-item ${selectedProjectId === project.id ? 'active' : ''}`}
                onClick={() => onProjectSelect(project.id)}
              >
                <FolderKanban size={18} />
                <span>{project.name}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item" onClick={onLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};
