import React, { useState, useEffect } from 'react';
import { X, Layout, AlignLeft, Calendar, ArrowRight, Users, Check } from 'lucide-react';
import { userService } from '../services/userService';
import '../styles/Modal.css';

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (name: string, description: string, deadline: string, members: string[]) => void;
  isLoading: boolean;
}

export const CreateProjectModal: React.FC<CreateProjectModalProps> = ({ 
  isOpen, 
  onClose, 
  onSubmit,
  isLoading 
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [availableUsers, setAvailableUsers] = useState<any[]>([]);
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadUsers();
    }
  }, [isOpen]);

  const loadUsers = async () => {
    try {
      const users = await userService.fetchAllUsers();
      setAvailableUsers(users);
    } catch (err) {
      console.error('Failed to load users:', err);
    }
  };

  const toggleMember = (uid: string) => {
    setSelectedMembers(prev => 
      prev.includes(uid) ? prev.filter(id => id !== uid) : [...prev, uid]
    );
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(name, description, deadline, selectedMembers);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass animate-scaleIn" style={{ maxWidth: '600px' }}>
        <div className="modal-header">
          <h2>Create New Project</h2>
          <button onClick={onClose} className="close-btn">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="projectName">Project Name</label>
            <div className="input-wrapper">
              <Layout size={20} className="input-icon" />
              <input
                id="projectName"
                type="text"
                placeholder="e.g., Marketing Campaign"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="projectDesc">Description</label>
            <div className="input-wrapper">
              <AlignLeft size={20} className="input-icon" style={{ alignSelf: 'flex-start', marginTop: '10px' }} />
              <textarea
                id="projectDesc"
                placeholder="What is this project about?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                required
              />
            </div>
          </div>

          <div className="form-row" style={{ display: 'flex', gap: '1rem' }}>
            <div className="form-group" style={{ flex: 1 }}>
              <label htmlFor="deadline">Deadline</label>
              <div className="input-wrapper">
                <Calendar size={20} className="input-icon" />
                <input
                  id="deadline"
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>Add Members</label>
            <div className="input-wrapper" style={{ position: 'relative' }}>
              <Users size={20} className="input-icon" />
              <div 
                className="select-users-box" 
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                style={{
                  minHeight: '45px',
                  padding: '10px 10px 10px 45px',
                  border: '1px solid #ffffff20',
                  borderRadius: '12px',
                  background: '#ffffff05',
                  cursor: 'pointer',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '5px'
                }}
              >
                {selectedMembers.length === 0 ? (
                  <span style={{ color: '#64748b' }}>Select team members...</span>
                ) : (
                  selectedMembers.map(uid => {
                    const user = availableUsers.find(u => u.uid === uid);
                    return (
                      <span key={uid} className="user-tag" style={{
                        background: '#3b82f620',
                        color: '#3b82f6',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        fontSize: '0.85rem'
                      }}>
                        {user?.fullName || 'User'}
                      </span>
                    );
                  })
                )}
              </div>

              {showUserDropdown && (
                <div className="users-dropdown glass" style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  zIndex: 100,
                  maxHeight: '200px',
                  overflowY: 'auto',
                  marginTop: '5px',
                  padding: '5px',
                  border: '1px solid #ffffff20',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
                }}>
                  {availableUsers.map(user => (
                    <div 
                      key={user.uid} 
                      className={`user-option ${selectedMembers.includes(user.uid) ? 'selected' : ''}`}
                      onClick={() => toggleMember(user.uid)}
                      style={{
                        padding: '8px 12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '2px'
                      }}
                    >
                      <span>{user.fullName} ({user.role})</span>
                      {selectedMembers.includes(user.uid) && <Check size={16} color="#3b82f6" />}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={isLoading}>
              {isLoading ? 'Creating...' : 'Create Project'}
              {!isLoading && <ArrowRight size={20} />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
