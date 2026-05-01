import { create } from 'zustand';

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'archived' | 'completed';
  members: string[]; // User IDs
  createdAt: string;
  deadline?: string;
}

interface ProjectStore {
  projects: Project[];
  isLoading: boolean;
  setProjects: (projects: Project[]) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  setLoading: (loading: boolean) => void;
}

export const useProjectStore = create<ProjectStore>((set) => ({
  projects: [],
  isLoading: false,
  setProjects: (projects) => set({ projects, isLoading: false }),
  addProject: (project) => set((state) => ({ projects: [project, ...state.projects] })),
  updateProject: (id, updates) => 
    set((state) => ({
      projects: state.projects.map((p) => (p.id === id ? { ...p, ...updates } : p))
    })),
  deleteProject: (id) => 
    set((state) => ({
      projects: state.projects.filter((p) => p.id !== id)
    })),
  setLoading: (isLoading) => set({ isLoading }),
}));
