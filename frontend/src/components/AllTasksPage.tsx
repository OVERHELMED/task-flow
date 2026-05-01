import React from 'react';
import { CheckCircle2, Clock, AlertCircle, Filter, Search } from 'lucide-react';
import { TaskCard } from './TaskCard';
import type { Task } from '../store/useTaskStore';
import '../styles/Board.css';

interface AllTasksPageProps {
  tasks: Task[];
  onUpdateTaskStatus: (taskId: string, status: Task['status']) => void;
  onDeleteTask: (taskId: string) => void;
  isAdmin: boolean;
}

export const AllTasksPage: React.FC<AllTasksPageProps> = ({ 
  tasks, 
  onUpdateTaskStatus,
  onDeleteTask,
  isAdmin 
}) => {
  const [filterStatus, setFilterStatus] = React.useState<Task['status'] | 'all'>('all');

  const filteredTasks = tasks.filter(task => 
    filterStatus === 'all' ? true : task.status === filterStatus
  );

  return (
    <div className="projects-page dashboard">
      <div className="welcome-section">
        <div className="welcome-text">
          <h1>My Tasks</h1>
          <p>You have {tasks.filter(t => t.status !== 'completed').length} pending tasks across all projects.</p>
        </div>
        <div className="board-actions">
          <div className="search-bar">
            <Search size={18} />
            <input type="text" placeholder="Search my tasks..." />
          </div>
          <select 
            className="filter-btn" 
            style={{ appearance: 'none', padding: '0.5rem 1rem' }}
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
          >
            <option value="all">All Status</option>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="tasks-grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
        gap: '1.5rem',
        marginTop: '2rem' 
      }}>
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <TaskCard 
              key={task.id} 
              task={task} 
              onStatusChange={onUpdateTaskStatus}
              onDelete={onDeleteTask}
              isAdmin={isAdmin}
            />
          ))
        ) : (
          <div className="empty-projects">
            <CheckCircle2 size={48} />
            <p>No tasks found. Relax or check other projects!</p>
          </div>
        )}
      </div>
    </div>
  );
};
