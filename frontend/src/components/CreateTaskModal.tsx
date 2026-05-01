import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { Task } from '../store/useTaskStore';
import '../styles/Modal.css';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (taskData: Omit<Task, 'id'>) => void;
  members: Array<{ uid: string; fullName: string; email: string }>;
  projectId: string;
}

export const CreateTaskModal: React.FC<CreateTaskModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  members,
  projectId
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Task['priority']>('medium');
  const [selectedAssigneeIds, setSelectedAssigneeIds] = useState<string[]>([]);

  if (!isOpen) return null;

  const toggleAssignee = (uid: string) => {
    setSelectedAssigneeIds(prev => 
      prev.includes(uid) ? prev.filter(id => id !== uid) : [...prev, uid]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const assigneeEmails = selectedAssigneeIds.map(uid => {
      const member = members.find(m => m.uid === uid);
      return member?.email || '';
    }).filter(email => email !== '');

    onSubmit({
      projectId,
      title,
      description,
      priority,
      status: 'todo',
      assigneeIds: selectedAssigneeIds,
      assigneeEmails: assigneeEmails
    });
    
    setTitle('');
    setDescription('');
    setSelectedAssigneeIds([]);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass" onClick={e => e.stopPropagation()} style={{ maxWidth: '500px' }}>
        <div className="modal-header">
          <h2>Create New Task</h2>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Task Title</label>
            <input 
              type="text" 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
              placeholder="e.g. Design Landing Page"
              required 
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={description} 
              onChange={e => setDescription(e.target.value)} 
              placeholder="What needs to be done?"
              rows={3}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Priority</label>
              <select value={priority} onChange={e => setPriority(e.target.value as any)}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Assignees</label>
            <div className="assignees-selection-list" style={{ 
              maxHeight: '150px', 
              overflowY: 'auto', 
              border: '1px solid #ffffff20', 
              borderRadius: '8px',
              padding: '5px'
            }}>
              {members.map(member => (
                <div 
                  key={member.uid} 
                  className={`assignee-option ${selectedAssigneeIds.includes(member.uid) ? 'selected' : ''}`}
                  onClick={() => toggleAssignee(member.uid)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '2px',
                    background: selectedAssigneeIds.includes(member.uid) ? '#3b82f620' : 'transparent',
                    fontSize: '0.9rem'
                  }}
                >
                  <span>{member.fullName}</span>
                  {selectedAssigneeIds.includes(member.uid) && <Check size={16} color="#3b82f6" />}
                </div>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="submit-btn">Create Task</button>
          </div>
        </form>
      </div>
    </div>
  );
};
