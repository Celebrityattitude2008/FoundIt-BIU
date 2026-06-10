import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { FONT } from './components/shared';
import AuthPage from './pages/AuthPage';
import OnboardingPage from './pages/OnboardingPage';
import PlanSelectPage from './pages/PlanSelectPage';
import HomePage from './pages/HomePage';
import FeedPage from './pages/FeedPage';
import ReportPage from './pages/ReportPage';
import ChatPage from './pages/ChatPage';
import GroupChatPage from './pages/GroupChatPage';
import ProfilePage from './pages/ProfilePage';
import AdminPage from './pages/AdminPage';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/auth" replace />;
  return <>{children}</>;
}

function OnboardingGuard({ children }: { children: React.ReactNode }) {
  const { user, profile, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/auth" replace />;
  if (!profile?.onboarded) return <Navigate to="/onboarding" replace />;
  if (!profile?.planSelected) return <Navigate to="/plan" replace />;
  return <>{children}</>;
}

export function LoadingScreen() {
  const { theme } = useTheme();
  return (
    <div style={{
      minHeight: '100vh', background: theme.bg, display: 'flex',
      alignItems: 'center', justifyContent: 'center', fontFamily: FONT,
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>🔍</div>
        <div style={{ color: theme.text, fontSize: 20, fontWeight: 800, letterSpacing: -0.5 }}>
          Found<span style={{ color: '#ff4d6d' }}>It</span> BIU
        </div>
        <div style={{ color: theme.subtext, fontSize: 13, marginTop: 6 }}>Loading...</div>
      </div>
    </div>
  );
}

export default function App() {
  const { theme } = useTheme();
  return (
    <div style={{ minHeight: '100vh', background: theme.bg, fontFamily: FONT, transition: 'background 0.4s ease' }}>
      <BrowserRouter>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/onboarding" element={<PrivateRoute><OnboardingPage /></PrivateRoute>} />
          <Route path="/plan" element={<PrivateRoute><PlanSelectPage /></PrivateRoute>} />
          <Route path="/" element={<OnboardingGuard><HomePage /></OnboardingGuard>} />
          <Route path="/feed" element={<OnboardingGuard><FeedPage /></OnboardingGuard>} />
          <Route path="/report" element={<OnboardingGuard><ReportPage /></OnboardingGuard>} />
          <Route path="/chat/:chatId" element={<OnboardingGuard><ChatPage /></OnboardingGuard>} />
          <Route path="/group-chat/:type" element={<OnboardingGuard><GroupChatPage /></OnboardingGuard>} />
          <Route path="/profile" element={<OnboardingGuard><ProfilePage /></OnboardingGuard>} />
          <Route path="/admin" element={<OnboardingGuard><AdminPage /></OnboardingGuard>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
