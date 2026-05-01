import React from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';
import '../styles/Modal.css';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  isLoading?: boolean;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  isLoading
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content glass animate-scaleIn" style={{ maxWidth: '400px', textAlign: 'center' }}>
        <div className="modal-header" style={{ justifyContent: 'center', borderBottom: 'none' }}>
          <div style={{ 
            width: '60px', 
            height: '60px', 
            borderRadius: '50%', 
            background: 'rgba(244, 63, 94, 0.1)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            marginBottom: '1rem'
          }}>
            <AlertTriangle size={32} color="#f43f5e" />
          </div>
          <button onClick={onClose} className="close-btn" style={{ position: 'absolute', top: '20px', right: '20px' }}>
            <X size={24} />
          </button>
        </div>

        <div className="modal-body" style={{ padding: '0 1rem 2rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>{title}</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>{message}</p>
        </div>

        <div className="modal-actions" style={{ display: 'flex', gap: '1rem' }}>
          <button 
            className="btn-secondary" 
            onClick={onClose} 
            style={{ flex: 1 }}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button 
            className="submit-btn" 
            onClick={onConfirm} 
            style={{ flex: 1, background: '#f43f5e' }}
            disabled={isLoading}
          >
            {isLoading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};
