import React, { useState, useEffect } from 'react';
import { Plus, Filter, Search, UserPlus } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { TaskCard } from './TaskCard';
import { CreateTaskModal } from './CreateTaskModal';
import { AddMemberModal } from './AddMemberModal';
import { projectService } from '../services/projectService';
import type { Project } from '../store/useProjectStore';
import type { Task } from '../store/useTaskStore';
import '../styles/Board.css';

interface ProjectBoardProps {
  project: Project;
  tasks: Task[];
  onAddTask: (taskData: Omit<Task, 'id'>) => void;
  onUpdateTaskStatus: (taskId: string, status: Task['status']) => void;
  onDeleteTask: (taskId: string) => void;
  isAdmin: boolean;
}

export const ProjectBoard: React.FC<ProjectBoardProps> = ({ 
  project, 
  tasks, 
  onAddTask, 
  onUpdateTaskStatus,
  onDeleteTask,
  isAdmin 
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [members, setMembers] = useState<Array<{uid: string, fullName: string, email: string}>>([]);
  const columns: Task['status'][] = ['todo', 'in-progress', 'completed'];

  useEffect(() => {
    loadMembers();
  }, [project.id]);

  const loadMembers = async () => {
    try {
      const data = await projectService.fetchProjectMembers(project.id);
      setMembers(data);
    } catch (err) {
      console.error('Failed to load members:', err);
    }
  };

  const handleAddMember = async (uid: string) => {
    try {
      const success = await projectService.addProjectMember(project.id, uid);
      if (success) {
        toast.success('Member added successfully!');
        loadMembers(); // Refresh members list
        setIsAddMemberOpen(false);
      }
    } catch (err) {
      toast.error('Failed to add member');
    }
  };

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getColumnTasks = (status: Task['status']) => {
    return filteredTasks.filter(task => task.status === status);
  };

  return (
    <div className="project-board">
      <div className="board-header">
        <div className="board-info">
          <h1>{project.name}</h1>
          <p>{project.description}</p>
        </div>
        <div className="board-actions">
          <div className="search-bar">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Search tasks..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="filter-btn" onClick={() => setSearchTerm('')}>
            <Filter size={18} />
            <span>Clear</span>
          </button>
          {isAdmin && (
            <>
              <button className="filter-btn" onClick={() => setIsAddMemberOpen(true)} style={{ color: '#3b82f6' }}>
                <UserPlus size={18} />
                <span>Add Member</span>
              </button>
              <button className="add-task-btn" onClick={() => setIsModalOpen(true)}>
                <Plus size={18} />
                <span>Add Task</span>
              </button>
            </>
          )}
        </div>
      </div>

      <div className="board-columns">
        {columns.map(status => (
          <div key={status} className="board-column">
            <div className="column-header">
              <h3>
                {status.replace('-', ' ').toUpperCase()} 
                <span className="task-count">{getColumnTasks(status).length}</span>
              </h3>
            </div>
            <div className="column-tasks">
              {getColumnTasks(status).map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onStatusChange={onUpdateTaskStatus}
                  onDelete={onDeleteTask}
                  isAdmin={isAdmin}
                />
              ))}
              {isAdmin && status === 'todo' && (
                <button className="add-task-inline" onClick={() => setIsModalOpen(true)}>
                  + Add a task
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <CreateTaskModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={onAddTask}
        members={members}
        projectId={project.id}
      />

      <AddMemberModal 
        isOpen={isAddMemberOpen}
        onClose={() => setIsAddMemberOpen(false)}
        onAdd={handleAddMember}
        title="Add Project Member"
      />
    </div>
  );
};
