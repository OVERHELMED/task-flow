import { useState, useCallback } from 'react';
import { useTaskStore } from '../store/useTaskStore';
import type { Task } from '../store/useTaskStore';
import { taskService } from '../services/taskService';

export const useTasks = () => {
  const { tasks, setTasks, addTask, updateTask, deleteTask, setLoading } = useTaskStore();
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async (projectId: string) => {
    setLoading(true);
    try {
      const data = await taskService.fetchTasksByProject(projectId);
      setTasks(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [setTasks, setLoading]);

  const fetchMyTasks = useCallback(async () => {
    setLoading(true);
    try {
      const data = await taskService.fetchMyTasks();
      setTasks(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [setTasks, setLoading]);

  const createTask = async (taskData: Omit<Task, 'id'>) => {
    try {
      const newTask = await taskService.createTask(taskData);
      addTask(newTask);
      return newTask;
    } catch (err: any) {
      setError(err.message);
      return null;
    }
  };

  const updateTaskStatus = async (taskId: string, status: Task['status']) => {
    try {
      await taskService.updateTaskStatus(taskId, status);
      updateTask(taskId, { status });
    } catch (err: any) {
      setError(err.message);
    }
  };

  return {
    tasks,
    fetchTasks,
    fetchMyTasks,
    createTask,
    updateTaskStatus,
    deleteTask,
    error
  };
};
