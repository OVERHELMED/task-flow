import { useEffect } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useProjectStore } from '../store/useProjectStore';
import { useTaskStore } from '../store/useTaskStore';
import { useAuth } from './useAuth';

export const useRealtimeSync = () => {
  const { user, isAdmin, isAuthenticated } = useAuth();
  const setProjects = useProjectStore((state) => state.setProjects);
  const setTasks = useTaskStore((state) => state.setTasks);

  useEffect(() => {
    if (!isAuthenticated || !user) return;

    console.log('[RealtimeSync] Setting up Firestore listeners...');

    // 1. Listen to Projects
    const projectsRef = collection(db, 'projects');
    const projectsQuery = isAdmin 
      ? query(projectsRef) 
      : query(projectsRef, where('members', 'array-contains', user.uid));

    const unsubscribeProjects = onSnapshot(projectsQuery, (snapshot) => {
      const projectsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as any[];
      console.log('[RealtimeSync] Projects updated:', projectsData.length);
      setProjects(projectsData);
    }, (error) => {
      console.error('[RealtimeSync] Project listener error:', error);
    });

    // 2. Listen to Tasks
    const tasksRef = collection(db, 'tasks');
    // For tasks, we can either listen to ALL tasks (if admin) or just assigned tasks
    // However, usually we listen to tasks of the currently selected project.
    // For "My Tasks" view, we listen to all tasks assigned to me.
    const tasksQuery = query(tasksRef, where('assigneeIds', 'array-contains', user.uid));

    const unsubscribeTasks = onSnapshot(tasksQuery, (snapshot) => {
      const tasksData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as any[];
      console.log('[RealtimeSync] My Tasks updated:', tasksData.length);
      // We only update "my tasks" here. Project-specific tasks are handled by the board.
    }, (error) => {
      console.error('[RealtimeSync] Task listener error:', error);
    });

    return () => {
      console.log('[RealtimeSync] Cleaning up listeners...');
      unsubscribeProjects();
      unsubscribeTasks();
    };
  }, [isAuthenticated, user, isAdmin, setProjects, setTasks]);
};
