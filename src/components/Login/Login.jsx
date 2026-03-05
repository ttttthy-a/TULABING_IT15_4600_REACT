import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1500));
        onLogin({ email: formData.email });
      } catch (error) {
        console.error('Login failed:', error);
      } finally {
        setIsLoading(false);
      }
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="login-container">

      {/* ── LEFT: Branding Panel ── */}
      <div className="login-branding">
        <div className="branding-content">
          <div className="branding-logo">✦</div>

          <h2>Everything you need,<br /><span>in one place</span></h2>
          <p>
            Manage your team, track performance, and grow your business
            with our powerful all-in-one dashboard.
          </p>

          <div className="branding-features">
            <div className="branding-feature">
              <div className="feature-icon">📊</div>
              <div className="feature-text">
                <strong>Real-time Analytics</strong>
                <span>Live data across all your metrics</span>
              </div>
            </div>
            <div className="branding-feature">
              <div className="feature-icon">👥</div>
              <div className="feature-text">
                <strong>Team Management</strong>
                <span>Collaborate seamlessly with your team</span>
              </div>
            </div>
            <div className="branding-feature">
              <div className="feature-icon">🔒</div>
              <div className="feature-text">
                <strong>Enterprise Security</strong>
                <span>Bank-grade encryption & access control</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT: Form Panel ── */}
      <div className="login-form-panel">
        <div className="login-card">
          <div className="login-header">
            <h1>Welcome Back</h1>
            <p>Please enter your details to sign in</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                />
                <span>Remember me</span>
              </label>
              <a href="/forgot-password" className="forgot-password">Forgot password?</a>
            </div>

            <button type="submit" className="login-button" disabled={isLoading}>
              {isLoading ? 'Signing in...' : 'Sign in'}
            </button>

            <div className="signup-prompt">
              Don't have an account? <a href="/signup">Sign up</a>
            </div>
          </form>

          <div className="social-login">
            <p className="divider">Or continue with</p>
            <div className="social-buttons">
              <button type="button" className="social-button google">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path fill="currentColor" d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
                </svg>
                Google
              </button>
              <button type="button" className="social-button github">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path fill="currentColor" d="M12,2C6.477,2,2,6.477,2,12c0,4.419,2.865,8.166,6.839,9.489c0.5,0.09,0.682-0.218,0.682-0.484c0-0.236-0.009-0.866-0.014-1.699c-2.782,0.602-3.369-1.34-3.369-1.34c-0.455-1.157-1.11-1.465-1.11-1.465c-0.909-0.62,0.069-0.608,0.069-0.608c1.004,0.071,1.532,1.03,1.532,1.03c0.891,1.529,2.341,1.089,2.91,0.833c0.091-0.647,0.349-1.086,0.635-1.337c-2.22-0.251-4.555-1.11-4.555-4.943c0-1.091,0.39-1.984,1.03-2.682c-0.103-0.252-0.446-1.27,0.098-2.646c0,0,0.84-0.269,2.75,1.025c0.8-0.223,1.65-0.334,2.5-0.338c0.85,0.004,1.7,0.115,2.5,0.338c1.91-1.294,2.75-1.025,2.75-1.025c0.544,1.376,0.201,2.394,0.098,2.646c0.64,0.698,1.03,1.591,1.03,2.682c0,3.841-2.337,4.687-4.565,4.935c0.359,0.307,0.679,0.917,0.679,1.852c0,1.335-0.012,2.415-0.012,2.741c0,0.267,0.18,0.579,0.688,0.481C19.138,20.161,22,16.418,22,12C22,6.477,17.523,2,12,2z"/>
                </svg>
                GitHub
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Login;