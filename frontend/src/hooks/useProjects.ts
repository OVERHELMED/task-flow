import { useEffect } from 'react';
import { useProjectStore } from '../store/useProjectStore';
import type { Project } from '../store/useProjectStore';
import { projectService } from '../services/projectService';
import { useAuth } from './useAuth';

export const useProjects = () => {
  const { projects, isLoading, setProjects, addProject, setLoading } = useProjectStore();
  const { isAdmin } = useAuth();

  useEffect(() => {
    // Only fetch if projects list is empty
    if (projects.length === 0 && !isLoading) {
      const loadProjects = async () => {
        setLoading(true);
        try {
          const data = await projectService.fetchProjects();
          setProjects(data);
        } catch (error) {
          console.error('[useProjects] Failed to fetch projects:', error);
          setLoading(false);
        }
      };
      loadProjects();
    }
  }, []);

  const createProject = async (name: string, description: string, deadline?: string, members: string[] = []) => {
    if (!isAdmin) {
      console.error('[useProjects] Unauthorized: Only admins can create projects');
      return null;
    }
    
    setLoading(true);
    try {
      const newProject = await projectService.createProject({
        name,
        description,
        deadline,
        status: 'active',
        members
      });
      addProject(newProject);
      return newProject;
    } catch (error) {
      console.error('[useProjects] Failed to create project:', error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    projects,
    isLoading,
    createProject,
    canCreateProject: isAdmin,
  };
};
