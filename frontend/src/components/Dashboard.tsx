import React from 'react';
import { FolderKanban, CheckCircle2, Clock, AlertCircle, Trash2 } from 'lucide-react';
import { CreateProjectModal } from './CreateProjectModal';
import { DeleteConfirmModal } from './DeleteConfirmModal';
import type { Project } from '../store/useProjectStore';
import '../styles/Dashboard.css';

interface DashboardProps {
  userName: string;
  stats: Array<{
    label: string;
    value: string;
    icon: any;
    color: string;
  }>;
  isAdmin: boolean;
  projects: Project[];
  onCreateProject: (name: string, description: string, deadline: string, members: string[]) => void;
  onDeleteProject?: (id: string) => void;
  isCreating: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({
  userName,
  stats,
  isAdmin,
  projects,
  onCreateProject,
  onDeleteProject,
  isCreating
}) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [deleteModalId, setDeleteModalId] = React.useState<string | null>(null);

  const handleDeleteProject = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setDeleteModalId(id);
  };

  const confirmDelete = () => {
    if (deleteModalId) {
      onDeleteProject?.(deleteModalId);
      setDeleteModalId(null);
    }
  };

  const handleCreateSubmit = (name: string, description: string, deadline: string, members: string[]) => {
    onCreateProject(name, description, deadline, members);
    setIsModalOpen(false);
  };

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <div className="welcome-text">
          <h1>Welcome back, {userName}! 👋</h1>
          <p>Here's what's happening with your projects today.</p>
        </div>
        {isAdmin && (
          <button className="create-project-btn" onClick={() => setIsModalOpen(true)}>
            <span>+ New Project</span>
          </button>
        )}
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="stat-card">
              <div className="stat-icon" style={{ backgroundColor: stat.color }}>
                <Icon size={24} />
              </div>
              <div className="stat-info">
                <h3>{stat.label}</h3>
                <p>{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="recent-projects-section">
        <div className="section-header">
          <h2>Recent Projects</h2>
          <button className="view-all-link">View All</button>
        </div>

        <div className="projects-list">
          {projects.length > 0 ? (
            projects.slice(0, 5).map((project) => (
              <div key={project.id} className="project-item glass">
                <div className="project-icon">
                  <FolderKanban size={20} />
                </div>
                <div className="project-details">
                  <h4>{project.name}</h4>
                  <p>{project.description}</p>
                </div>
                <div className="project-actions">
                  <span className={`status-tag ${project.status}`}>{project.status}</span>
                  {isAdmin && (
                    <button className="delete-project-btn" onClick={(e) => handleDeleteProject(e, project.id)}>
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <p>No projects found. Create your first project to get started!</p>
            </div>
          )}
        </div>
      </div>

      <CreateProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateSubmit}
        isLoading={isCreating}
      />

      <DeleteConfirmModal 
        isOpen={!!deleteModalId}
        onClose={() => setDeleteModalId(null)}
        onConfirm={confirmDelete}
        title="Delete Project"
        message="Are you sure you want to delete this project? All associated tasks will be lost."
      />
    </div>
  );
};
