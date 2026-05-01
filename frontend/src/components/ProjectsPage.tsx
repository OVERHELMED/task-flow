import { FolderKanban, Calendar, Users, ArrowRight, Plus, Trash2 } from 'lucide-react';
import { DeleteConfirmModal } from './DeleteConfirmModal';
import type { Project } from '../store/useProjectStore';
import '../styles/Dashboard.css'; // Reusing some grid styles
import { toast } from 'react-hot-toast';
import React from 'react';

interface ProjectsPageProps {
  projects: Project[];
  onProjectClick: (id: string) => void;
  onNewProject: () => void;
  onDeleteProject: (id: string) => void;
  isAdmin: boolean;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ 
  projects, 
  onProjectClick, 
  onNewProject,
  onDeleteProject,
  isAdmin 
}) => {
  const [deleteModalId, setDeleteModalId] = React.useState<string | null>(null);

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setDeleteModalId(id);
  };

  const confirmDelete = () => {
    if (deleteModalId) {
      onDeleteProject(deleteModalId);
      setDeleteModalId(null);
    }
  };

  return (
    <div className="projects-page dashboard">
      <DeleteConfirmModal 
        isOpen={!!deleteModalId}
        onClose={() => setDeleteModalId(null)}
        onConfirm={confirmDelete}
        title="Delete Project"
        message="Are you sure you want to delete this project? All associated tasks will be removed."
      />
      <div className="welcome-section">
        <div className="welcome-text">
          <h1>All Projects</h1>
          <p>You are a member of {projects.length} projects.</p>
        </div>
        {isAdmin && (
          <button className="create-project-btn" onClick={onNewProject}>
            <Plus size={18} />
            <span>New Project</span>
          </button>
        )}
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="project-card glass transition-all"
            onClick={() => onProjectClick(project.id)}
          >
            <div className="project-card-header">
              <div className="project-icon-large" style={{ position: 'relative' }}>
                <FolderKanban size={24} />
                {project.status === 'active' && (
                  <span className="green-signal-pulse" title="Active Project"></span>
                )}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span className={`status-tag ${project.status}`}>{project.status}</span>
                {isAdmin && (
                  <button 
                    className="delete-project-btn-small" 
                    onClick={(e) => handleDelete(e, project.id)}
                    style={{ background: 'none', border: 'none', color: '#f43f5e', cursor: 'pointer', padding: '4px', display: 'flex' }}
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>
            
            <div className="project-card-content">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>

            <div className="project-card-footer">
              <div className="project-info-item">
                <Users size={16} />
                <span>{project.members.length} Members</span>
              </div>
              <div className="project-info-item">
                <Calendar size={16} />
                <span>{project.deadline ? new Date(project.deadline).toLocaleDateString() : 'No deadline'}</span>
              </div>
              <div className="view-board-btn">
                <span>View Board</span>
                <ArrowRight size={16} />
              </div>
            </div>
          </div>
        ))}

        {projects.length === 0 && (
          <div className="empty-projects">
            <FolderKanban size={48} />
            <p>No projects found. Create one to get started!</p>
            {isAdmin && (
              <button onClick={onNewProject} className="create-project-btn">
                Create First Project
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
