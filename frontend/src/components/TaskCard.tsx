import React from 'react';
import { Clock, MessageSquare, MoreHorizontal, Trash2 } from 'lucide-react';
import type { Task } from '../store/useTaskStore';

interface TaskCardProps {
  task: Task;
  onStatusChange?: (id: string, status: Task['status']) => void;
  onDelete?: (id: string) => void;
  onClick?: (task: Task) => void;
  isAdmin: boolean;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onStatusChange, onDelete, onClick, isAdmin }) => {
  const priorityColor = {
    high: '#f43f5e',
    medium: '#f59e0b',
    low: '#10b981'
  }[task.priority];

  const handleStatusClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAdmin) return; // Only admins can cycle status
    const statuses: Task['status'][] = ['todo', 'in-progress', 'completed'];
    const currentIndex = statuses.indexOf(task.status);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];
    onStatusChange?.(task.id, nextStatus);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Delete this task?')) {
      onDelete?.(task.id);
    }
  };

  return (
    <div className="task-card glass transition-all" onClick={() => onClick?.(task)}>
      <div className="task-card-header">
        <span 
          className="priority-badge" 
          style={{ backgroundColor: `${priorityColor}20`, color: priorityColor }}
        >
          {task.priority}
        </span>
        <div className="card-actions">
          <div className="status-indicator" onClick={handleStatusClick} title="Click to cycle status">
            <span className={`status-dot ${task.status}`}></span>
            <span className="status-text">{task.status.replace('-', ' ')}</span>
          </div>
          {isAdmin && (
            <button className="delete-task-btn" onClick={handleDelete}>
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>

      <h4 className="task-title">{task.title}</h4>
      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-card-footer">
        <div className="task-meta">
          {task.dueDate && (
            <div className="meta-item">
              <Clock size={14} />
              <span>{new Date(task.dueDate).toLocaleDateString()}</span>
            </div>
          )}
        </div>
        
        <div className="task-assignee">
          {task.assigneeIds && task.assigneeIds.length > 0 ? (
            <div className="avatar-stack" style={{ display: 'flex', marginLeft: 'auto' }}>
              {task.assigneeIds.slice(0, 3).map((id, index) => (
                <div 
                  key={id} 
                  className="avatar-circle" 
                  style={{ 
                    marginLeft: index === 0 ? 0 : '-10px',
                    border: '2px solid var(--card-bg)',
                    fontSize: '0.7rem'
                  }}
                >
                  {task.assigneeEmails?.[index]?.charAt(0).toUpperCase() || 'U'}
                </div>
              ))}
              {task.assigneeIds.length > 3 && (
                <div className="avatar-placeholder" style={{ marginLeft: '-10px', fontSize: '0.7rem' }}>
                  +{task.assigneeIds.length - 3}
                </div>
              )}
            </div>
          ) : (
            <div className="avatar-placeholder">+</div>
          )}
        </div>
      </div>
    </div>
  );
};
