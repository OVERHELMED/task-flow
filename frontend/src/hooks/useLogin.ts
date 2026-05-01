import { useState } from 'react';
import { authService } from '../services/authService';
import { useAuthStore } from '../store/useAuthStore';

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const setAuth = useAuthStore((state) => state.setAuth);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const user = await authService.login(email, password);
      console.log('[useLogin] Login successful, updating store');
      setAuth(user as any);
      return true;
    } catch (err: any) {
      console.error('[useLogin] Login failed:', err.message);
      setError(err.message || 'An error occurred during login');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const user = await authService.signInWithGoogle();
      console.log('[useLogin] Google Login successful, updating store');
      setAuth(user as any);
      return true;
    } catch (err: any) {
      console.error('[useLogin] Google Login failed:', err.message);
      setError(err.message || 'An error occurred during Google login');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { login, loginWithGoogle, isLoading, error };
};
