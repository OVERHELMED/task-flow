import React, { useState, useEffect } from 'react';
import { X, UserPlus, Search, Check, ArrowRight } from 'lucide-react';
import { userService } from '../services/userService';
import '../styles/Modal.css';

interface AddMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (uid: string) => void;
  title: string;
}

export const AddMemberModal: React.FC<AddMemberModalProps> = ({ 
  isOpen, 
  onClose, 
  onAdd,
  title
}) => {
  const [allUsers, setAllUsers] = useState<any[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadUsers();
      setSelectedIds([]);
    }
  }, [isOpen]);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const users = await userService.fetchAllUsers();
      setAllUsers(users);
    } catch (err) {
      console.error('Failed to load users:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleUser = (uid: string) => {
    setSelectedIds(prev => 
      prev.includes(uid) ? prev.filter(id => id !== uid) : [...prev, uid]
    );
  };

  const handleAddSelected = () => {
    selectedIds.forEach(uid => onAdd(uid));
    setSelectedIds([]);
    onClose();
  };

  const filteredUsers = allUsers.filter(user => 
    user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content glass animate-scaleIn" style={{ maxWidth: '450px' }}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button onClick={onClose} className="close-btn">
            <X size={24} />
          </button>
        </div>

        <div className="modal-form">
          <div className="form-group">
            <div className="input-wrapper">
              <Search size={20} className="input-icon" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="users-list-selection glass" style={{ maxHeight: '300px', overflowY: 'auto', borderRadius: '12px', padding: '10px' }}>
            {loading ? (
              <div style={{ padding: '20px', textAlign: 'center', opacity: 0.6 }}>Loading users...</div>
            ) : filteredUsers.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', opacity: 0.6 }}>No users found</div>
            ) : (
              filteredUsers.map(user => (
                <div 
                  key={user.uid} 
                  className={`user-option ${selectedIds.includes(user.uid) ? 'selected' : ''}`}
                  onClick={() => toggleUser(user.uid)}
                  style={{
                    padding: '12px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '6px',
                    border: '1px solid #ffffff05',
                    background: selectedIds.includes(user.uid) ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                    transition: 'all 0.2s'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{user.fullName}</div>
                    <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>{user.email}</div>
                  </div>
                  {selectedIds.includes(user.uid) ? (
                    <Check size={20} color="#3b82f6" />
                  ) : (
                    <UserPlus size={18} color="#94a3b8" />
                  )}
                </div>
              ))
            )}
          </div>

          <div className="modal-actions" style={{ marginTop: '20px', gap: '1rem', display: 'flex' }}>
            <button type="button" onClick={onClose} className="btn-secondary" style={{ flex: 1 }}>
              Cancel
            </button>
            <button 
              type="button" 
              onClick={handleAddSelected} 
              className="submit-btn" 
              style={{ flex: 2 }}
              disabled={selectedIds.length === 0}
            >
              Add {selectedIds.length} {selectedIds.length === 1 ? 'Member' : 'Members'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
