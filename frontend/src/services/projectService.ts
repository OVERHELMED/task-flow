import type { Project } from '../store/useProjectStore';
import { auth } from '../firebase/config';

const API_URL = 'http://localhost:8000';

const getAuthHeader = async () => {
  const user = auth.currentUser;
  if (!user) return {};
  const token = await user.getIdToken();
  return { 'Authorization': `Bearer ${token}` };
};

export const projectService = {
  fetchProjects: async (): Promise<Project[]> => {
    console.log('[ProjectService] Fetching projects from backend');
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/projects/`, { headers });
    
    if (!response.ok) {
      throw new Error('Failed to fetch projects');
    }
    
    return response.json();
  },

  createProject: async (projectData: Omit<Project, 'id' | 'createdAt'>): Promise<Project> => {
    console.log('[ProjectService] Creating project on backend:', projectData.name);
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/projects/`, {
      method: 'POST',
      headers: {
        ...headers,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(projectData)
    });
    
    if (!response.ok) {
      throw new Error('Failed to create project');
    }
    
    return response.json();
  },

  deleteProject: async (id: string): Promise<boolean> => {
    console.log('[ProjectService] Deleting project on backend:', id);
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/projects/${id}`, {
      method: 'DELETE',
      headers
    });
    
    return response.ok;
  },

  fetchProjectMembers: async (projectId: string): Promise<Array<{uid: string, fullName: string, email: string}>> => {
    console.log('[ProjectService] Fetching members for project:', projectId);
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/projects/${projectId}/members`, { headers });
    
    if (!response.ok) {
      throw new Error('Failed to fetch project members');
    }
    
    return response.json();
  },

  addProjectMember: async (projectId: string, memberUid: string): Promise<boolean> => {
    console.log('[ProjectService] Adding member to project:', projectId, memberUid);
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/projects/${projectId}/members/${memberUid}`, {
      method: 'POST',
      headers
    });
    
    return response.ok;
  }
};
