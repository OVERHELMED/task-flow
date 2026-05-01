import { auth } from '../firebase/config';

const API_URL = 'http://localhost:8000';

const getAuthHeader = async () => {
  const user = auth.currentUser;
  if (!user) return {};
  const token = await user.getIdToken();
  return { 'Authorization': `Bearer ${token}` };
};

export const userService = {
  fetchAllUsers: async (): Promise<Array<{uid: string, fullName: string, email: string, role: string}>> => {
    console.log('[UserService] Fetching all users from backend');
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/users/`, { headers });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to fetch users');
    }
    
    return response.json();
  },

  updateProfile: async (data: { fullName?: string, location?: string }) => {
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/users/me`, {
      method: 'PUT',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to update profile');
    }
    
    return response.json();
  }
};
