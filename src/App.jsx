import { AppProvider, useApp } from './context/AppContext';
import LoginPage from './pages/LoginPage';
import AppShell from './components/AppShell';
import { Toaster } from 'react-hot-toast';

function AppRouter() {
  const { isAuthenticated, darkMode } = useApp();
  return (
    <div className={darkMode ? 'dark-mode' : 'light-mode'}>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: darkMode ? '#222a3d' : '#ffffff',
            color: darkMode ? '#dae2fd' : '#141c2e',
            border: 'none',
            borderRadius: '12px',
            fontSize: '0.875rem',
            fontFamily: 'Inter, sans-serif',
            boxShadow: darkMode
              ? '0 8px 32px rgba(0,0,0,0.5)'
              : '0 8px 32px rgba(20,28,46,0.12)',
            padding: '12px 16px',
          },
          success: {
            iconTheme: { primary: '#4edea3', secondary: darkMode ? '#222a3d' : '#fff' },
          },
          error: {
            iconTheme: { primary: '#ffb2b7', secondary: darkMode ? '#222a3d' : '#fff' },
          },
        }}
      />
      {isAuthenticated ? <AppShell /> : <LoginPage />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
