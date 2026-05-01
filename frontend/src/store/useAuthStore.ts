import { create } from 'zustand';

interface User {
  uid: string;
  displayName: string;
  email: string;
  role?: string;
}

interface AuthStore {
  user: User | null;
  userData: any | null;
  isAuthenticated: boolean;
  setAuth: (user: User | null, userData?: any) => void;
  updateRole: (role: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: JSON.parse(localStorage.getItem('mock_user') || 'null'),
  userData: null,
  isAuthenticated: !!localStorage.getItem('mock_user'),
  setAuth: (user, userData = null) => {
    if (user) {
      localStorage.setItem('mock_user', JSON.stringify(user));
      const finalUserData = userData || { fullName: user.displayName, role: 'admin' };
      set({ user, userData: finalUserData, isAuthenticated: true });
    } else {
      localStorage.removeItem('mock_user');
      set({ user: null, userData: null, isAuthenticated: false });
    }
  },
  updateRole: (role: string) => {
    set((state) => ({
      userData: state.userData ? { ...state.userData, role } : { role }
    }));
    console.log('[AuthStore] Role updated to:', role);
  },
  logout: () => {
    localStorage.removeItem('mock_user');
    set({ user: null, userData: null, isAuthenticated: false });
  },
}));
