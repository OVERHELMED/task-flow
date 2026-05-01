import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { projectService } from '../services/projectService';
import { toast } from 'react-hot-toast';

export const useProjectQueries = () => {
  const queryClient = useQueryClient();

  const projectsQuery = useQuery({
    queryKey: ['projects'],
    queryFn: () => projectService.fetchProjects(),
    enabled: !!localStorage.getItem('mock_user'), // Only fetch if mock user exists
  });

  const createProjectMutation = useMutation({
    mutationFn: (data: any) => projectService.createProject(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Project created successfully!');
    },
    onError: (error: any) => {
      toast.error('Failed to create project: ' + error.message);
    }
  });

  const deleteProjectMutation = useMutation({
    mutationFn: (id: string) => projectService.deleteProject(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Project deleted successfully!');
    },
    onError: (error: any) => {
      toast.error('Failed to delete project: ' + error.message);
    }
  });

  return {
    projectsQuery,
    createProjectMutation,
    deleteProjectMutation
  };
};
