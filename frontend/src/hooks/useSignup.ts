import { useState } from 'react';
import { authService } from '../services/authService';
import { useAuthStore } from '../store/useAuthStore';

export const useSignup = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const setAuth = useAuthStore((state) => state.setAuth);

  const signup = async (email: string, password: string, fullName: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const user = await authService.signUp(email, password, fullName);
      console.log('[useSignup] Signup successful, updating store');
      setAuth(user as any);
      return true;
    } catch (err: any) {
      console.error('[useSignup] Signup failed:', err.message);
      setError(err.message || 'An error occurred during signup');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const signUpWithGoogle = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const user = await authService.signInWithGoogle();
      console.log('[useSignup] Google Signup successful, updating store');
      setAuth(user as any);
      return true;
    } catch (err: any) {
      console.error('[useSignup] Google Signup failed:', err.message);
      setError(err.message || 'An error occurred during Google signup');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { signup, signUpWithGoogle, isLoading, error };
};
