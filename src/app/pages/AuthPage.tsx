import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, FONT, glassCard } from '../components/shared';

export default function AuthPage() {
  const { user, profile, signInWithGoogle, loading } = useAuth();
  const { theme, isDark, toggleTheme } = useTheme();
  const nav = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      if (!profile?.onboarded) nav('/onboarding');
      else if (!profile?.planSelected) nav('/plan');
      else nav('/');
    }
  }, [user, profile, loading, nav]);

  const handleGoogle = async () => {
    try {
      await signInWithGoogle();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', background: theme.bg, fontFamily: FONT,
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '24px 20px',
      position: 'relative', overflow: 'hidden',
    }}>
      <button onClick={toggleTheme} style={{
        position: 'absolute', top: 20, right: 20,
        background: theme.card, border: `1px solid ${theme.cardBorder}`,
        borderRadius: 12, padding: '8px 12px', cursor: 'pointer', fontSize: 18,
      }}>
        {isDark ? '☀️' : '🌙'}
      </button>

      {isDark && (
        <>
          <div style={{
            position: 'absolute', top: -100, left: -100, width: 400, height: 400,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,77,109,0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', bottom: -80, right: -80, width: 350, height: 350,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,245,255,0.1) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
        </>
      )}

      <div style={{ maxWidth: 400, width: '100%', textAlign: 'center' }}>
        <div style={{ marginBottom: 36 }}>
          <div style={{
            width: 80, height: 80, borderRadius: 28, margin: '0 auto 20px',
            background: `linear-gradient(135deg, ${PINK}, #c0392b)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 36,
            boxShadow: `0 8px 32px rgba(255,77,109,0.4)`,
          }}>
            🔍
          </div>
          <h1 style={{ color: theme.text, fontSize: 34, fontWeight: 900, margin: '0 0 8px', letterSpacing: -1 }}>
            Found<span style={{ color: PINK }}>It</span> BIU
          </h1>
          <p style={{ color: theme.subtext, fontSize: 15, margin: 0, lineHeight: 1.5 }}>
            The lost & found app for<br />
            <strong style={{ color: CYAN }}>Benson Idahosa University</strong> students
          </p>
        </div>

        <div style={{ ...glassCard(theme), padding: '28px 24px', marginBottom: 20 }}>
          <div style={{ display: 'flex', gap: 12, marginBottom: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
            {['📱 Report Lost Items', '🔍 Find What\'s Found', '💬 Chat Anonymously'].map(f => (
              <span key={f} style={{
                fontSize: 12, color: theme.subtext, background: theme.inputBg,
                padding: '4px 10px', borderRadius: 8,
                border: `1px solid ${theme.inputBorder}`,
              }}>{f}</span>
            ))}
          </div>

          <button onClick={handleGoogle} style={{
            width: '100%', padding: '15px 20px',
            background: isDark ? 'rgba(255,255,255,0.08)' : 'white',
            border: `1.5px solid ${isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.12)'}`,
            borderRadius: 16, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
            fontSize: 15, fontWeight: 700,
            color: theme.text,
            fontFamily: FONT,
            transition: 'all 0.2s',
            boxShadow: isDark ? '0 4px 20px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.08)',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>
        </div>

        <p style={{ color: theme.dimtext, fontSize: 11, margin: 0 }}>
          Only for BIU students. By signing in you agree to our terms.
        </p>
      </div>
    </div>
  );
}
