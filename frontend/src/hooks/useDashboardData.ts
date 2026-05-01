import { FolderKanban, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { useProjectStore } from '../store/useProjectStore';
import { useTaskStore } from '../store/useTaskStore';

export const useDashboardData = () => {
  const { projects } = useProjectStore();
  const { tasks } = useTaskStore();

  const stats = [
    { 
      label: 'Total Projects', 
      value: projects.length.toString(), 
      icon: FolderKanban, 
      color: '#6366f1' 
    },
    { 
      label: 'Active Tasks', 
      value: tasks.filter(t => t.status === 'in-progress').length.toString(), 
      icon: Clock, 
      color: '#a855f7' 
    },
    { 
      label: 'Completed Tasks', 
      value: tasks.filter(t => t.status === 'completed').length.toString(), 
      icon: CheckCircle2, 
      color: '#22c55e' 
    },
    { 
      label: 'High Priority', 
      value: tasks.filter(t => t.priority === 'high').length.toString(), 
      icon: AlertCircle, 
      color: '#f43f5e' 
    },
  ];

  return {
    stats,
  };
};
