import { useState, useMemo, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider, CssBaseline, Box, CircularProgress } from '@mui/material';
import { ThemeProvider } from './components/ThemeProvider';
import { getLightTheme, getDarkTheme } from './theme/muiTheme';
import { useTheme } from './components/ThemeProvider';
import { LandingPage } from './components/LandingPage';
import { MuiLoginPage } from './components/MuiLoginPage';
import { MuiSignupPage } from './components/MuiSignupPage';
import { MuiDashboard } from './components/MuiDashboard';
import { MuiSettingsPage } from './components/MuiSettingsPage';
import { MuiInsightsPage } from './components/MuiInsightsPage';
import { Toaster, toast } from 'sonner';
import { getStoredSession, logout as logoutRequest } from './services/auth';

export interface User {
  id: number;
  email: string;
  name: string;
}

type Page = 'landing' | 'login' | 'signup' | 'dashboard' | 'settings' | 'insights';

function AppContent() {
  const { theme } = useTheme();
  const muiTheme = useMemo(
    () => (theme === 'dark' ? getDarkTheme() : getLightTheme()),
    [theme]
  );

  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [isRestoringSession, setIsRestoringSession] = useState(true);

  // Restaura a sessão (token + usuário) salva no localStorage ao recarregar a página.
  useEffect(() => {
    const session = getStoredSession();
    if (session) {
      setUser({ id: session.id, email: session.email, name: session.nome });
      setCurrentPage('dashboard');
    }
    setIsRestoringSession(false);
  }, []);

  // Se a API responder 401 (token expirado/inválido) em qualquer chamada, desloga.
  useEffect(() => {
    const handleUnauthorized = () => {
      setUser(null);
      setCurrentPage('landing');
      toast.error('Sua sessão expirou. Faça login novamente.');
    };
    window.addEventListener('habit-tracker:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('habit-tracker:unauthorized', handleUnauthorized);
  }, []);

  const handleLogin = (id: number, email: string, name: string) => {
    setUser({ id, email, name });
    setCurrentPage('dashboard');
  };

  const handleSignup = (id: number, email: string, name: string) => {
    setUser({ id, email, name });
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    logoutRequest();
    setUser(null);
    setCurrentPage('landing');
  };

  const handleUpdateUser = (name: string) => {
    if (user) {
      setUser({ ...user, name });
    }
  };

  if (isRestoringSession) {
    return (
      <Box sx={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <MuiThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Toaster position="top-right" richColors closeButton />
      {!user ? (
        <>
          {currentPage === 'landing' && (
            <LandingPage
              onNavigateToLogin={() => setCurrentPage('login')}
              onNavigateToSignup={() => setCurrentPage('signup')}
            />
          )}
          {currentPage === 'login' && (
            <MuiLoginPage
              onLogin={handleLogin}
              onNavigateToSignup={() => setCurrentPage('signup')}
              onNavigateToLanding={() => setCurrentPage('landing')}
            />
          )}
          {currentPage === 'signup' && (
            <MuiSignupPage
              onSignup={handleSignup}
              onNavigateToLogin={() => setCurrentPage('login')}
              onNavigateToLanding={() => setCurrentPage('landing')}
            />
          )}
        </>
      ) : (
        <>
          {currentPage === 'dashboard' && (
            <MuiDashboard
              user={user}
              onLogout={handleLogout}
              onOpenSettings={() => setCurrentPage('settings')}
              onOpenInsights={() => setCurrentPage('insights')}
            />
          )}
          {currentPage === 'settings' && (
            <MuiSettingsPage
              user={user}
              onBack={() => setCurrentPage('dashboard')}
              onUpdateUser={handleUpdateUser}
            />
          )}
          {currentPage === 'insights' && (
            <MuiInsightsPage user={user} onBack={() => setCurrentPage('dashboard')} />
          )}
        </>
      )}
    </MuiThemeProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
