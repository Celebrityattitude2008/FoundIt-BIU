import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { lazy, Suspense } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { FONT } from './components/shared';
import { Search } from 'lucide-react';

// Lazy-load every page — each becomes its own JS chunk
const LandingPage       = lazy(() => import('./pages/LandingPage'));
const AuthPage          = lazy(() => import('./pages/AuthPage'));
const TermsPage         = lazy(() => import('./pages/TermsPage'));
const OnboardingPage    = lazy(() => import('./pages/OnboardingPage'));
const HomePage          = lazy(() => import('./pages/HomePage'));
const FeedPage          = lazy(() => import('./pages/FeedPage'));
const ReportPage        = lazy(() => import('./pages/ReportPage'));
const ChatPage          = lazy(() => import('./pages/ChatPage'));
const GroupChatPage     = lazy(() => import('./pages/GroupChatPage'));
const ProfilePage       = lazy(() => import('./pages/ProfilePage'));
const AdminPage         = lazy(() => import('./pages/AdminPage'));
const NotificationsPage = lazy(() => import('./pages/NotificationsPage'));

export function LoadingScreen() {
  const { theme } = useTheme();
  return (
    <div style={{
      minHeight: '100vh', background: theme.bg, display: 'flex',
      alignItems: 'center', justifyContent: 'center', fontFamily: FONT,
    }}>
      <div style={{ textAlign: 'center' }}>
        <Search size={48} color="#ff4d6d" style={{ margin: '0 auto 16px', filter: 'drop-shadow(0 0 12px rgba(255,77,109,0.5))' }} />
        <div style={{ color: theme.text, fontSize: 20, fontWeight: 800, letterSpacing: -0.5 }}>
          Found<span style={{ color: '#ff4d6d' }}>It</span> BIU
        </div>
        <div style={{ color: theme.subtext, fontSize: 13, marginTop: 6 }}>Loading...</div>
      </div>
    </div>
  );
}

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/auth" replace />;
  return <>{children}</>;
}

// Admin-only route — Google sign-in required, no onboarding needed
function AdminRoute({ children }: { children: React.ReactNode }) {
  const { user, isAdmin, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/auth" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function OnboardingGuard({ children }: { children: React.ReactNode }) {
  const { user, profile, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/auth" replace />;
  if (!profile?.onboarded) return <Navigate to="/onboarding" replace />;
  return <>{children}</>;
}

function HomeRoute() {
  const { user, profile, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!user) return <LandingPage />;
  if (!profile?.onboarded) return <Navigate to="/onboarding" replace />;
  return <HomePage />;
}

export default function App() {
  const { theme } = useTheme();
  return (
    <div style={{ minHeight: '100vh', background: theme.bg, fontFamily: FONT, transition: 'background 0.4s ease' }}>
      <BrowserRouter>
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route path="/"              element={<HomeRoute />} />
            <Route path="/auth"          element={<AuthPage />} />
            <Route path="/terms"         element={<TermsPage />} />
            <Route path="/onboarding"    element={<PrivateRoute><OnboardingPage /></PrivateRoute>} />
            <Route path="/feed"          element={<OnboardingGuard><FeedPage /></OnboardingGuard>} />
            <Route path="/report"        element={<OnboardingGuard><ReportPage /></OnboardingGuard>} />
            <Route path="/chat/:chatId"  element={<OnboardingGuard><ChatPage /></OnboardingGuard>} />
            <Route path="/group-chat/:type" element={<OnboardingGuard><GroupChatPage /></OnboardingGuard>} />
            <Route path="/profile"       element={<OnboardingGuard><ProfilePage /></OnboardingGuard>} />
            <Route path="/admin"         element={<AdminRoute><AdminPage /></AdminRoute>} />
            <Route path="/notifications" element={<OnboardingGuard><NotificationsPage /></OnboardingGuard>} />
            <Route path="*"              element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </div>
  );
}
