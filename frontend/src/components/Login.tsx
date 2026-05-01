import React, { useState } from 'react';
import { Mail, Lock, Zap, ArrowRight } from 'lucide-react';
import '../styles/Auth.css';

interface LoginProps {
  onLogin: (email: string, password: string) => void;
  onGoogleLogin: () => void;
  isLoading: boolean;
  error: string | null;
  onNavigateToSignup: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, onGoogleLogin, isLoading, error, onNavigateToSignup }) => {
  const [formData, setFormData] = useState({
    email: 'adarshkumar00311@gmail.com',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(formData.email, formData.password);
  };

  return (
    <div className="auth-container">
      <div className="auth-card glass">
        <div className="auth-header">
          <div className="auth-logo">
            <Zap fill="#6366f1" size={32} color="#6366f1" />
            <h1>TaskFlow</h1>
          </div>
          <h2>Welcome back</h2>
          <p>Please enter your details to sign in</p>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <Mail size={20} className="input-icon" />
              <input
                id="email"
                type="email"
                placeholder="adarshkumar00311@gmail.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <div className="label-row">
              <label htmlFor="password">Password</label>
              <button type="button" className="forgot-password">Forgot password?</button>
            </div>
            <div className="input-wrapper">
              <Lock size={20} className="input-icon" />
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>
          </div>

          <button type="submit" className="auth-submit" disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Sign in'}
            {!isLoading && <ArrowRight size={20} />}
          </button>
        </form>

        <div className="auth-divider">
          <span>or continue with</span>
        </div>

        <button 
          type="button" 
          className="google-auth-btn" 
          onClick={onGoogleLogin}
          disabled={isLoading}
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" />
          Sign in with Google
        </button>

        <div className="auth-footer">
          <p>
            Don't have an account?{' '}
            <button onClick={onNavigateToSignup} className="auth-link">
              Sign up for free
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
