import { useApp } from '../context/AppContext';
import Sidebar from './Sidebar';
import DashboardPage from '../pages/DashboardPage';
import TransactionsPage from '../pages/TransactionsPage';
import InsightsPage from '../pages/InsightsPage';
import MobileNav from './MobileNav';

export default function AppShell() {
  const { activeTab } = useApp();

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardPage />;
      case 'transactions': return <TransactionsPage />;
      case 'insights': return <InsightsPage />;
      default: return <DashboardPage />;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        {renderPage()}
      </main>
      <MobileNav />
    </div>
  );
}
