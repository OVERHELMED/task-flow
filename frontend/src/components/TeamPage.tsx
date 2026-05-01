import React, { useState, useEffect } from 'react';
import { Users, UserPlus, Mail, Shield, Search, CheckCircle2, Plus, UserPlus as UserPlusIcon } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { userService } from '../services/userService';
import { projectService } from '../services/projectService';
import { teamService } from '../services/teamService';
import { CreateTeamModal } from './CreateTeamModal';
import { AddMemberModal } from './AddMemberModal';
import type { Project } from '../store/useProjectStore';
import '../styles/Dashboard.css';

interface TeamPageProps {
  projects: Project[];
  isAdmin: boolean;
}

export const TeamPage: React.FC<TeamPageProps> = ({ projects, isAdmin }) => {
  const [allUsers, setAllUsers] = useState<any[]>([]);
  const [myTeams, setMyTeams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [isCreatingTeam, setIsCreatingTeam] = useState(false);
  const [isAddTeamMemberOpen, setIsAddTeamMemberOpen] = useState(false);
  const [activeTeamId, setActiveTeamId] = useState('');

  useEffect(() => {
    loadData();
  }, [isAdmin]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (isAdmin) {
        const [users, allTeams] = await Promise.all([
          userService.fetchAllUsers(),
          teamService.fetchAllTeams()
        ]);
        setAllUsers(users);
        setMyTeams(allTeams);
      } else {
        const teams = await teamService.fetchMyTeams();
        setMyTeams(teams);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTeam = async (teamData: any) => {
    setIsCreatingTeam(true);
    try {
      await teamService.createTeam(teamData);
      toast.success('Team created successfully!');
      setIsTeamModalOpen(false);
      loadData();
    } catch (err: any) {
      toast.error('Failed to create team: ' + err.message);
    } finally {
      setIsCreatingTeam(false);
    }
  };

  const handleAddTeamMember = async (uid: string) => {
    try {
      await teamService.addTeamMember(activeTeamId, uid);
      toast.success('Member added to team successfully!');
      setIsAddTeamMemberOpen(false);
      loadData();
    } catch (err: any) {
      toast.error('Failed to add team member: ' + err.message);
    }
  };

  const openAddTeamMember = (teamId: string) => {
    setActiveTeamId(teamId);
    setIsAddTeamMemberOpen(true);
  };

  const handleAddMember = async (userUid: string) => {
    if (!selectedProjectId) {
      toast.error('Please select a project first');
      return;
    }
    try {
      const success = await projectService.addProjectMember(selectedProjectId, userUid);
      if (success) {
        toast.success('Member invited successfully!');
      }
    } catch (err: any) {
      toast.error('Failed to add member: ' + err.message);
    }
  };

  const filteredUsers = allUsers.filter(user => 
    user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="projects-page dashboard">
      <div className="welcome-section">
        <div className="welcome-text">
          <h1>{isAdmin ? 'Team Management' : 'My Teams'}</h1>
          <p>{isAdmin ? 'Manage users and teams across the organization.' : 'View your team members and collaborators.'}</p>
        </div>
        <div className="board-actions">
          {isAdmin && (
            <button className="create-project-btn" onClick={() => setIsTeamModalOpen(true)}>
              <Plus size={18} />
              <span>Create Team</span>
            </button>
          )}
        </div>
      </div>

      {myTeams.length > 0 && (
        <div className="teams-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          {myTeams.map(team => (
            <div key={team.id} className="project-card glass">
              <div className="project-card-header">
                <div className="project-icon-large" style={{ position: 'relative' }}>
                  <Users size={24} />
                  {team.isActive && (
                    <span className="green-signal-pulse" title="Active Team"></span>
                  )}
                </div>
                {team.isActive && <span className="status-tag active">Active</span>}
              </div>
              <div className="project-card-content">
                <h3>{team.name}</h3>
                <p>Team Leader ID: {team.leaderId}</p>
              </div>
              <div className="project-card-footer">
                <div className="project-info-item">
                  <Users size={16} />
                  <span>{team.members.length} Members</span>
                </div>
                {isAdmin && (
                  <button 
                    className="view-board-btn" 
                    style={{ opacity: 1, transform: 'none' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      openAddTeamMember(team.id);
                    }}
                  >
                    <UserPlusIcon size={16} />
                    <span>Add Member</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {isAdmin && (
        <>
          <div className="board-actions" style={{ marginBottom: '2rem' }}>
            <div className="search-bar" style={{ width: '100%', maxWidth: 'none' }}>
              <Search size={18} />
              <input 
                type="text" 
                placeholder="Search users by name or email..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <select 
              className="filter-btn" 
              style={{ appearance: 'none', padding: '0.5rem 1rem', marginLeft: '1rem' }}
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
            >
              <option value="">Invite to Project...</option>
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="animate-pulse">Loading directory...</div>
          ) : error ? (
            <div className="error-text">{error}</div>
          ) : (
            <div className="users-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {filteredUsers.map(user => (
                <div key={user.uid} className="project-item glass" style={{ padding: '1.25rem 2rem' }}>
                  <div className="project-icon" style={{ backgroundColor: user.role === 'admin' ? '#f59e0b20' : '#3b82f620', color: user.role === 'admin' ? '#f59e0b' : '#3b82f6' }}>
                    <Shield size={20} />
                  </div>
                  <div className="project-details">
                    <h4 style={{ margin: 0 }}>{user.fullName}</h4>
                    <p style={{ margin: 0, fontSize: '0.85rem' }}>{user.email}</p>
                  </div>
                  <div className="project-actions" style={{ marginLeft: 'auto' }}>
                    <span className={`status-tag ${user.role}`} style={{ marginRight: '1rem' }}>{user.role}</span>
                    <button 
                      className="add-task-btn" 
                      style={{ padding: '0.5rem 1rem' }}
                      onClick={() => handleAddMember(user.uid)}
                    >
                      <UserPlus size={16} />
                      <span>Invite</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {!loading && myTeams.length === 0 && (
        <div className="empty-projects">
          <Users size={48} />
          <p>You are not currently part of any teams.</p>
        </div>
      )}

      <CreateTeamModal 
        isOpen={isTeamModalOpen}
        onClose={() => setIsTeamModalOpen(false)}
        onSubmit={handleCreateTeam}
        isLoading={isCreatingTeam}
      />

      <AddMemberModal 
        isOpen={isAddTeamMemberOpen}
        onClose={() => setIsAddTeamMemberOpen(false)}
        onAdd={handleAddTeamMember}
        title="Add Team Member"
      />
    </div>
  );
};
