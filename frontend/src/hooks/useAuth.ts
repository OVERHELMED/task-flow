import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { authService } from '../services/authService';

export const useAuth = () => {
  const { user, userData, isAuthenticated, setAuth } = useAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = authService.subscribeToAuthChanges(async (firebaseUser) => {
      if (firebaseUser) {
        const data = await authService.getUserData(firebaseUser.uid);
        setAuth(firebaseUser as any, data);
      } else {
        setAuth(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [setAuth]);

  return {
    user,
    userData,
    loading,
    isAuthenticated,
    isAdmin: userData?.role === 'admin',
  };
};
