import { auth } from '../firebase/config';

const API_URL = 'http://localhost:8000';

const getAuthHeader = async () => {
  const user = auth.currentUser;
  if (!user) return {};
  const token = await user.getIdToken();
  return { 'Authorization': `Bearer ${token}` };
};

export const teamService = {
  fetchMyTeams: async () => {
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/teams/me`, { headers });
    if (!response.ok) throw new Error('Failed to fetch teams');
    return response.json();
  },

  fetchAllTeams: async () => {
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/teams/`, { headers });
    if (!response.ok) throw new Error('Failed to fetch all teams');
    return response.json();
  },

  createTeam: async (teamData: { name: string; leaderId: string; members: string[] }) => {
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/teams/`, {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify(teamData)
    });
    if (!response.ok) throw new Error('Failed to create team');
    return response.json();
  },

  addTeamMember: async (teamId: string, userId: string) => {
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/teams/${teamId}/members/${userId}`, {
      method: 'POST',
      headers
    });
    if (!response.ok) throw new Error('Failed to add team member');
    return response.json();
  }
};
