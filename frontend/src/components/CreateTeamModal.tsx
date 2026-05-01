import React, { useState, useEffect } from 'react';
import { X, Users, Shield, Check, ArrowRight } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { userService } from '../services/userService';
import '../styles/Modal.css';

interface CreateTeamModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (teamData: { name: string; leaderId: string; members: string[] }) => void;
  isLoading: boolean;
}

export const CreateTeamModal: React.FC<CreateTeamModalProps> = ({ 
  isOpen, 
  onClose, 
  onSubmit,
  isLoading 
}) => {
  const [name, setName] = useState('');
  const [leaderId, setLeaderId] = useState('');
  const [availableUsers, setAvailableUsers] = useState<any[]>([]);
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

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
    if (!leaderId) {
      toast.error('Please select a team leader');
      return;
    }
    onSubmit({
      name,
      leaderId,
      members: selectedMembers.includes(leaderId) ? selectedMembers : [...selectedMembers, leaderId]
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass animate-scaleIn" style={{ maxWidth: '600px' }}>
        <div className="modal-header">
          <h2>Create New Team</h2>
          <button onClick={onClose} className="close-btn">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Team Name</label>
            <div className="input-wrapper">
              <Users size={20} className="input-icon" />
              <input
                type="text"
                placeholder="e.g. Frontend Squad"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Team Leader</label>
            <div className="input-wrapper">
              <Shield size={20} className="input-icon" />
              <select 
                value={leaderId} 
                onChange={(e) => setLeaderId(e.target.value)}
                required
                style={{ width: '100%', padding: '10px 10px 10px 45px', borderRadius: '12px', background: '#ffffff05', color: 'white', border: '1px solid #ffffff20' }}
              >
                <option value="" style={{ background: '#1e293b' }}>Select Leader...</option>
                {availableUsers.map(user => (
                  <option key={user.uid} value={user.uid} style={{ background: '#1e293b' }}>
                    {user.fullName} ({user.role})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Team Members</label>
            <div className="users-list-selection glass" style={{ maxHeight: '200px', overflowY: 'auto', borderRadius: '12px', padding: '10px' }}>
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
                    marginBottom: '4px',
                    background: selectedMembers.includes(user.uid) ? '#3b82f620' : 'transparent'
                  }}
                >
                  <span>{user.fullName}</span>
                  {selectedMembers.includes(user.uid) && <Check size={16} color="#3b82f6" />}
                </div>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary" disabled={isLoading}>
              {isLoading ? 'Creating...' : 'Create Team'}
              {!isLoading && <ArrowRight size={20} />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
