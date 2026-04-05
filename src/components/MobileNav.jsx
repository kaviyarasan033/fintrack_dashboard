import { useApp } from '../context/AppContext';
import { LayoutDashboard, Receipt, BarChart3 } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: Receipt },
  { id: 'insights', label: 'Insights', icon: BarChart3 },
];

export default function MobileNav() {
  const { activeTab, setTab } = useApp();

  return (
    <nav className="mobile-nav">
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          id={`mobile-nav-${id}`}
          className={`mobile-nav-item ${activeTab === id ? 'active' : ''}`}
          onClick={() => setTab(id)}
        >
          <Icon size={22} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
