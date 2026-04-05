import { useApp } from '../context/AppContext';
import {
  LayoutDashboard, Receipt, BarChart3, Settings,
  LogOut, Moon, Sun, TrendingUp, Shield, Eye, ChevronDown
} from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: Receipt },
  { id: 'insights', label: 'Insights', icon: BarChart3 },
];

export default function Sidebar() {
  const { user, activeTab, setTab, logout, setRole, darkMode, toggleDarkMode } = useApp();
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  const handleLogout = () => {
    toast.success('Logged out successfully. See you soon!');
    setTimeout(() => logout(), 500);
  };

  const handleRoleSwitch = (role) => {
    setRole(role);
    setRoleMenuOpen(false);
    toast.success(
      role === 'admin'
        ? '🔐 Switched to Admin — Full access enabled'
        : '👁 Switched to Viewer — Read-only mode active'
    );
  };

  const handleDarkMode = () => {
    toggleDarkMode();
    toast(`${darkMode ? '☀️ Light' : '🌙 Dark'} mode activated`, { icon: darkMode ? '☀️' : '🌙' });
  };

  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="sidebar-logo">
          <TrendingUp size={22} color="#c0c1ff" />
        </div>
        <div>
          <div className="sidebar-brand-name">FinTrack</div>
          <div className="sidebar-brand-sub">Wealth Management</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            id={`nav-${id}`}
            className={`sidebar-nav-item ${activeTab === id ? 'active' : ''}`}
            onClick={() => setTab(id)}
          >
            <Icon size={20} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        {/* Role Toggle */}
        <div className="role-section">
          <div className="role-label">Current Role</div>
          <div className="role-selector" onClick={() => setRoleMenuOpen(!roleMenuOpen)}>
            <div className={`role-badge ${user?.role}`}>
              {user?.role === 'admin' ? <Shield size={12} /> : <Eye size={12} />}
              {user?.role === 'admin' ? 'Admin' : 'Viewer'}
            </div>
            <ChevronDown size={14} className={roleMenuOpen ? 'rotated' : ''} />
          </div>
          {roleMenuOpen && (
            <div className="role-dropdown">
              <button
                className="role-option admin"
                onClick={() => handleRoleSwitch('admin')}
              >
                <Shield size={14} /> Admin — Full Access
              </button>
              <button
                className="role-option viewer"
                onClick={() => handleRoleSwitch('viewer')}
              >
                <Eye size={14} /> Viewer — Read Only
              </button>
            </div>
          )}
        </div>

        {/* Dark Mode */}
        <button id="toggle-darkmode" className="sidebar-action-btn" onClick={handleDarkMode}>
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
        </button>

        {/* User Profile */}
        <div className="sidebar-user">
          <div className="user-avatar" style={{ background: user?.avatarColor }}>
            {user?.avatar}
          </div>
          <div className="user-info">
            <div className="user-name">{user?.name}</div>
            <div className="user-email">{user?.email}</div>
          </div>
          <button id="logout-btn" className="logout-btn" onClick={handleLogout} title="Logout">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
