import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { taskService } from '../services/taskService';
import { toast } from 'react-hot-toast';

export const useTaskQueries = (projectId?: string) => {
  const queryClient = useQueryClient();

  const tasksQuery = useQuery({
    queryKey: ['tasks', projectId],
    queryFn: () => projectId ? taskService.fetchTasksByProject(projectId) : Promise.resolve([]),
    enabled: !!projectId && !!localStorage.getItem('mock_user'),
  });

  const myTasksQuery = useQuery({
    queryKey: ['tasks', 'me'],
    queryFn: () => taskService.fetchMyTasks(),
    enabled: !!localStorage.getItem('mock_user'),
  });

  const updateTaskStatusMutation = useMutation({
    mutationFn: ({ taskId, status }: { taskId: string, status: string }) => 
      taskService.updateTaskStatus(taskId, status),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
    onError: (error: any) => {
      toast.error('Failed to update task: ' + error.message);
    }
  });

  const createTaskMutation = useMutation({
    mutationFn: (data: any) => taskService.createTask(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success('Task created successfully!');
    },
    onError: (error: any) => {
      toast.error('Failed to create task: ' + error.message);
    }
  });

  const deleteTaskMutation = useMutation({
    mutationFn: (id: string) => taskService.deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success('Task deleted successfully!');
    },
    onError: (error: any) => {
      toast.error('Failed to delete task: ' + error.message);
    }
  });

  return {
    tasksQuery,
    myTasksQuery,
    updateTaskStatusMutation,
    createTaskMutation,
    deleteTaskMutation
  };
};
