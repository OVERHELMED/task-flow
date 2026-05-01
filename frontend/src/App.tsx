import React from 'react';
import { FolderKanban, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { useNavigation } from './hooks/useNavigation';
import { useDashboardData } from './hooks/useDashboardData';
import { useAuth } from './hooks/useAuth';
import { useLogin } from './hooks/useLogin';
import { useSignup } from './hooks/useSignup';
import { useTheme } from './hooks/useTheme';
import { useProjects } from './hooks/useProjects';
import { Sidebar } from './components/Sidebar';
import { TopNavbar } from './components/TopNavbar';
import { Dashboard } from './components/Dashboard';
import { ProjectBoard } from './components/ProjectBoard';
import { ProjectsPage } from './components/ProjectsPage';
import { AllTasksPage } from './components/AllTasksPage';
import { TeamPage } from './components/TeamPage';
import { SettingsPage } from './components/SettingsPage';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { Profile } from './components/Profile';
import { getNavItems } from './services/navigationService';
import { authService } from './services/authService';
import { useAuthStore } from './store/useAuthStore';
import { useTasks } from './hooks/useTasks';
import { useRealtimeSync } from './hooks/useRealtimeSync';

import { Toaster } from 'react-hot-toast';

import { useProjectQueries } from './hooks/useProjectQueries';
import { useTaskQueries } from './hooks/useTaskQueries';

function App() {
  const user = useAuthStore((state) => state.user);
  const userData = useAuthStore((state) => state.userData);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isAdmin = userData?.role === 'admin';
  const theme = useAuthStore((state) => state.theme);
  const toggleTheme = useAuthStore((state) => state.toggleTheme);
  const logout = useAuthStore((state) => state.logout);
  const updateRole = useAuthStore((state) => state.updateRole);
  
  // Auth Hooks
  const { login, loginWithGoogle, isLoading: isLoggingIn, error: loginError } = useLogin();
  const { signup, signUpWithGoogle, isLoading: isSigningUp, error: signupError } = useSignup();
  const loading = false; // Mock loading state for now or get from auth listener if implemented

  const [activeView, setActiveView] = React.useState('dashboard');
  const [selectedProjectId, setSelectedProjectId] = React.useState<string | undefined>();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [globalSearchTerm, setGlobalSearchTerm] = React.useState('');

  // TanStack Query Hooks
  const { projectsQuery, createProjectMutation, deleteProjectMutation } = useProjectQueries();
  const { tasksQuery, myTasksQuery, updateTaskStatusMutation, createTaskMutation, deleteTaskMutation } = useTaskQueries(selectedProjectId);

  const projects = projectsQuery.data || [];
  const tasks = activeView === 'tasks' ? (myTasksQuery.data || []) : (tasksQuery.data || []);
  const isProjectLoading = projectsQuery.isLoading;
  const isTaskLoading = activeView === 'tasks' ? myTasksQuery.isLoading : tasksQuery.isLoading;
  const isCreating = createProjectMutation.isPending;
  
  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(globalSearchTerm.toLowerCase()) ||
    p.description?.toLowerCase().includes(globalSearchTerm.toLowerCase())
  );

  const navItems = getNavItems(isAdmin);

  const filteredTasks = tasks.filter(t => 
    t.title.toLowerCase().includes(globalSearchTerm.toLowerCase()) ||
    t.description?.toLowerCase().includes(globalSearchTerm.toLowerCase())
  );

  const selectedProject = projects.find(p => p.id === selectedProjectId);

  const onViewChange = (view: string) => setActiveView(view);
  const navigateToDashboard = () => setActiveView('dashboard');
  const navigateToProfile = () => setActiveView('profile');
  const navigateToLogin = () => setActiveView('login');
  const navigateToSignup = () => setActiveView('signup');

  const handleViewChange = (view: string) => {
    onViewChange(view);
  };

  const handleProjectSelect = (id: string) => {
    setSelectedProjectId(id);
    onViewChange('project-board');
  };

  const handleCreateProject = async (name: string, description: string, deadline: string, members: string[]) => {
    createProjectMutation.mutate({ name, description, deadline, members });
  };

  const handleDeleteProject = async (id: string) => {
    deleteProjectMutation.mutate(id, {
      onSuccess: () => {
        if (selectedProjectId === id) {
          navigateToDashboard();
        }
      }
    });
  };

  const handleCreateTask = async (taskData: any) => {
    createTaskMutation.mutate(taskData);
  };

  const handleDeleteTask = async (id: string) => {
    deleteTaskMutation.mutate(id);
  };

  const updateTaskStatus = (taskId: string, status: string) => {
    updateTaskStatusMutation.mutate({ taskId, status });
  };

  const handleLogout = async () => {
    console.log('[App] Handling logout');
    await logout();
  };

  const handleLogin = async (email: string, password: string) => {
    await login(email, password);
  };

  const handleGoogleLogin = async () => {
    await loginWithGoogle();
  };

  const handleSignup = async (email: string, password: string, fullName: string) => {
    await signup(email, password, fullName);
  };

  const handleGoogleSignup = async () => {
    await signUpWithGoogle();
  };

  if (loading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a', color: 'white' }}>
        <div className="animate-pulse">Loading TaskFlow...</div>
      </div>
    );
  }

  // Auth Routing
  if (!isAuthenticated) {
    if (activeView === 'signup') {
      return (
        <Signup 
          onSignup={handleSignup} 
          onGoogleSignup={handleGoogleSignup}
          isLoading={isSigningUp} 
          error={signupError} 
          onNavigateToLogin={navigateToLogin} 
        />
      );
    }
    return (
      <Login 
        onLogin={handleLogin} 
        onGoogleLogin={handleGoogleLogin}
        isLoading={isLoggingIn} 
        error={loginError} 
        onNavigateToSignup={navigateToSignup} 
      />
    );
  }

  const stats = [
    { 
      label: 'Active Projects', 
      value: filteredProjects.filter(p => p.status === 'active').length.toString(), 
      icon: FolderKanban, 
      color: '#6366f1' 
    },
    { 
      label: 'Pending Tasks', 
      value: filteredTasks.filter(t => t.status !== 'completed').length.toString(), 
      icon: Clock, 
      color: '#f59e0b' 
    },
    { 
      label: 'Completed', 
      value: filteredTasks.filter(t => t.status === 'completed').length.toString(), 
      icon: CheckCircle2, 
      color: '#10b981' 
    },
    { 
      label: 'High Priority', 
      value: filteredTasks.filter(t => t.priority === 'high').length.toString(), 
      icon: AlertCircle, 
      color: '#f43f5e' 
    },
  ];

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <Dashboard 
            userName={userData?.fullName || user?.displayName || 'User'} 
            stats={stats} 
            isAdmin={isAdmin}
            projects={filteredProjects}
            onCreateProject={handleCreateProject}
            onDeleteProject={handleDeleteProject}
            isCreating={isProjectLoading}
          />
        );
      case 'projects':
        return (
          <ProjectsPage 
            projects={filteredProjects}
            onProjectClick={handleProjectSelect}
            onDeleteProject={handleDeleteProject}
            onNewProject={() => {
              onViewChange('dashboard'); // Go to dashboard and open modal (simplest for now)
              // Or better, we could have the modal state in App.tsx
            }}
            isAdmin={isAdmin}
          />
        );
      case 'tasks':
        return (
          <AllTasksPage 
            tasks={filteredTasks}
            onUpdateTaskStatus={updateTaskStatus}
            onDeleteTask={handleDeleteTask}
            isAdmin={isAdmin}
          />
        );
      case 'team':
        return (
          <TeamPage 
            projects={filteredProjects}
            isAdmin={isAdmin}
          />
        );
      case 'settings':
        return (
          <SettingsPage 
            userData={userData || {}}
            theme={theme}
            toggleTheme={toggleTheme}
          />
        );
      case 'project-board':
        return selectedProject ? (
          <ProjectBoard 
            project={selectedProject} 
            tasks={tasks}
            onAddTask={handleCreateTask}
            onUpdateTaskStatus={updateTaskStatus}
            onDeleteTask={handleDeleteTask}
            isAdmin={isAdmin}
          />
        ) : (
          <div style={{ padding: '2rem', textAlign: 'center' }}>Project not found</div>
        );
      case 'profile':
        return (
          <Profile 
            userData={{
              fullName: userData?.fullName || user?.displayName || 'User',
              email: userData?.email || user?.email || '',
              role: userData?.role || 'User',
              location: 'San Francisco, CA',
              joinDate: 'April 2024'
            }} 
            onRoleChange={updateRole}
          />
        );
      default:
        return (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
            <h2>{activeView.charAt(0).toUpperCase() + activeView.slice(1)} View</h2>
            <p>This section is under development.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <Toaster position="top-right" />
      <Sidebar 
        activeView={activeView} 
        onViewChange={(view) => {
          handleViewChange(view);
          setIsSidebarOpen(false);
        }} 
        selectedProjectId={selectedProjectId}
        onProjectSelect={(id) => {
          handleProjectSelect(id);
          setIsSidebarOpen(false);
        }}
        navItems={navItems} 
        projects={projects}
        onLogout={handleLogout}
        isOpen={isSidebarOpen}
      />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <TopNavbar 
          userName={userData?.fullName || user?.displayName || 'User'} 
          theme={theme}
          toggleTheme={toggleTheme}
          onProfileClick={navigateToProfile}
          onLogout={handleLogout}
          onSettingsClick={() => onViewChange('settings')}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          searchTerm={globalSearchTerm}
          onSearch={setGlobalSearchTerm}
        />
        
        <div 
          className="flex-1 overflow-auto animate-fadeIn"
          onClick={() => isSidebarOpen && setIsSidebarOpen(false)}
        >
          {renderView()}
        </div>
      </main>
    </div>
  );
}

export default App;
