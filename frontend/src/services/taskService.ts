import type { Task } from '../store/useTaskStore';
import { auth } from '../firebase/config';

const API_URL = 'http://localhost:8000';

const getAuthHeader = async () => {
  const user = auth.currentUser;
  if (!user) return {};
  const token = await user.getIdToken();
  return { 'Authorization': `Bearer ${token}` };
};

export const taskService = {
  fetchMyTasks: async (): Promise<Task[]> => {
    console.log('[TaskService] Fetching all tasks for current user');
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/tasks/me`, { headers });
    
    if (!response.ok) {
      throw new Error('Failed to fetch user tasks');
    }
    
    return response.json();
  },

  fetchTasksByProject: async (projectId: string): Promise<Task[]> => {
    console.log('[TaskService] Fetching tasks for project from backend:', projectId);
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/tasks/project/${projectId}`, { headers });
    
    if (!response.ok) {
      throw new Error('Failed to fetch tasks');
    }
    
    return response.json();
  },

  updateTaskStatus: async (taskId: string, status: Task['status']): Promise<Task> => {
    console.log('[TaskService] Updating task status on backend:', taskId, status);
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/tasks/${taskId}`, {
      method: 'PATCH',
      headers: {
        ...headers,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ status })
    });
    
    if (!response.ok) {
      throw new Error('Failed to update task status');
    }
    
    return response.json();
  },

  createTask: async (taskData: Omit<Task, 'id'>): Promise<Task> => {
    console.log('[TaskService] Creating task on backend:', taskData.title);
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/tasks/`, {
      method: 'POST',
      headers: {
        ...headers,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(taskData)
    });
    
    if (!response.ok) {
      throw new Error('Failed to create task');
    }
    
    return response.json();
  },

  deleteTask: async (taskId: string): Promise<boolean> => {
    console.log('[TaskService] Deleting task on backend:', taskId);
    const headers = await getAuthHeader();
    const response = await fetch(`${API_URL}/tasks/${taskId}`, {
      method: 'DELETE',
      headers
    });
    
    return response.ok;
  }
};
