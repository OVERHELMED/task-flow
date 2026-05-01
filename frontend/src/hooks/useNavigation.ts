import { useState } from 'react';

export const useNavigation = (initialView = 'login') => {
  const [activeView, setActiveView] = useState(initialView);

  const onViewChange = (view: string) => {
    console.log('[useNavigation] Changing view to:', view);
    setActiveView(view);
  };

  const navigateToLogin = () => {
    console.log('[useNavigation] Navigating to Login');
    setActiveView('login');
  };

  const navigateToSignup = () => {
    console.log('[useNavigation] Navigating to Signup');
    setActiveView('signup');
  };

  const navigateToDashboard = () => {
    console.log('[useNavigation] Navigating to Dashboard');
    setActiveView('dashboard');
  };

  const navigateToProfile = () => {
    console.log('[useNavigation] Navigating to Profile');
    setActiveView('profile');
  };

  return {
    activeView,
    onViewChange,
    navigateToLogin,
    navigateToSignup,
    navigateToDashboard,
    navigateToProfile,
  };
};
