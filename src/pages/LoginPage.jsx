import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Eye, EyeOff, TrendingUp, Shield, Users } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const loadingToast = toast.loading('Signing you in...');
    await new Promise((r) => setTimeout(r, 800));
    const result = login(email, password);
    setLoading(false);
    toast.dismiss(loadingToast);
    if (result.success) {
      toast.success(`Welcome back, ${result.user?.name || 'User'}! 🎉`);
    } else {
      setError(result.error);
      toast.error('Invalid credentials. Please try again.');
    }
  };

  const quickLogin = (role) => {
    if (role === 'admin') { setEmail('admin@fintrack.io'); setPassword('admin123'); }
    else { setEmail('viewer@fintrack.io'); setPassword('viewer123'); }
  };

  return (
    <div className="login-page">
      <div className="login-bg">
        <div className="login-orb orb-1" />
        <div className="login-orb orb-2" />
        <div className="login-orb orb-3" />
      </div>

      <div className="login-container">
        {/* Left Brand Panel */}
        <div className="login-brand">
          <div className="brand-logo-wrap">
            <div className="brand-icon">
              <TrendingUp size={32} color="#c0c1ff" />
            </div>
            <h1 className="brand-name">FinTrack</h1>
            <p className="brand-subtitle">Sovereign Financial Experience</p>
          </div>

          <div className="brand-features">
            <div className="brand-feature">
              <div className="feature-icon"><Shield size={18} /></div>
              <div>
                <div className="feature-title">Bank-Grade Security</div>
                <div className="feature-desc">End-to-end encrypted data</div>
              </div>
            </div>
            <div className="brand-feature">
              <div className="feature-icon"><TrendingUp size={18} /></div>
              <div>
                <div className="feature-title">Real-Time Analytics</div>
                <div className="feature-desc">Live financial insights</div>
              </div>
            </div>
            <div className="brand-feature">
              <div className="feature-icon"><Users size={18} /></div>
              <div>
                <div className="feature-title">Role-Based Access</div>
                <div className="feature-desc">Admin & Viewer controls</div>
              </div>
            </div>
          </div>

          <div className="brand-stat-row">
            <div className="brand-stat">
              <span className="stat-num">$142K</span>
              <span className="stat-lbl">Portfolio Value</span>
            </div>
            <div className="brand-stat">
              <span className="stat-num">61%</span>
              <span className="stat-lbl">Savings Rate</span>
            </div>
            <div className="brand-stat">
              <span className="stat-num">24+</span>
              <span className="stat-lbl">Transactions</span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="login-form-panel">
          <div className="login-form-inner">
            <h2 className="login-heading">Welcome Back</h2>
            <p className="login-subheading">Sign in to your financial dashboard</p>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  id="login-email"
                  type="email"
                  className="form-input"
                  placeholder="you@fintrack.io"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-with-icon">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    className="form-input"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="input-icon-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && <div className="form-error">{error}</div>}

              <button
                id="login-submit"
                type="submit"
                className={`btn-primary btn-full ${loading ? 'loading' : ''}`}
                disabled={loading}
              >
                {loading ? <span className="spinner" /> : 'Sign In to Dashboard'}
              </button>
            </form>

            <div className="quick-login-section">
              <p className="quick-login-label">Quick Demo Access</p>
              <div className="quick-login-btns">
                <button
                  id="quick-admin"
                  className="quick-btn admin-btn"
                  onClick={() => quickLogin('admin')}
                >
                  <Shield size={14} />
                  Admin
                </button>
                <button
                  id="quick-viewer"
                  className="quick-btn viewer-btn"
                  onClick={() => quickLogin('viewer')}
                >
                  <Eye size={14} />
                  Viewer
                </button>
              </div>
              <div className="credentials-hint">
                <div><span>Admin:</span> admin@fintrack.io / admin123</div>
                <div><span>Viewer:</span> viewer@fintrack.io / viewer123</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
