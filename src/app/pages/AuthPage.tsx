import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, FONT, glassCard } from '../components/shared';
import { Search, Mail, Lock, Eye, EyeOff, User, Moon, Sun, AlertCircle } from 'lucide-react';

type Mode = 'signin' | 'signup';

export default function AuthPage() {
  const { user, profile, signInWithGoogle, loading } = useAuth();
  const { theme, isDark, toggleTheme } = useTheme();
  const nav = useNavigate();
  const [mode, setMode] = useState<Mode>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!loading && user) {
      if (!profile?.onboarded) nav('/onboarding');
      else if (!profile?.planSelected) nav('/plan');
      else nav('/');
    }
  }, [user, profile, loading, nav]);

  const handleGoogle = async () => {
    setError('');
    try {
      await signInWithGoogle();
    } catch (e: any) {
      setError(e.message || 'Google sign-in failed.');
    }
  };

  const handleEmailAuth = async () => {
    setError('');
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    if (mode === 'signup' && !name.trim()) { setError('Please enter your name.'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setWorking(true);
    try {
      if (mode === 'signup') {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(cred.user, { displayName: name.trim() });
        await setDoc(doc(db, 'users', cred.user.uid), {
          uid: cred.user.uid,
          name: name.trim(),
          email: cred.user.email || '',
          matric: '',
          gender: 'male',
          hostel: '',
          room: '',
          level: '',
          plan: 'free',
          reputation: 0,
          onboarded: false,
          planSelected: false,
          photoURL: '',
          createdAt: serverTimestamp(),
        });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (e: any) {
      const msg: Record<string, string> = {
        'auth/email-already-in-use': 'That email is already registered. Sign in instead.',
        'auth/user-not-found': 'No account found. Create one instead.',
        'auth/wrong-password': 'Incorrect password. Try again.',
        'auth/invalid-email': 'Enter a valid email address.',
        'auth/too-many-requests': 'Too many attempts. Try again later.',
        'auth/invalid-credential': 'Wrong email or password.',
      };
      setError(msg[e.code] || e.message || 'Something went wrong.');
    } finally {
      setWorking(false);
    }
  };

  const inputRow = (
    icon: React.ReactNode,
    placeholder: string,
    value: string,
    onChange: (v: string) => void,
    type = 'text',
    rightEl?: React.ReactNode,
  ) => (
    <div style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
        color: theme.dimtext, display: 'flex', pointerEvents: 'none',
      }}>{icon}</div>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleEmailAuth()}
        style={{
          width: '100%', padding: '13px 42px 13px 42px',
          borderRadius: 14,
          background: theme.inputBg,
          border: `1.5px solid ${theme.inputBorder}`,
          color: theme.text, fontSize: 14, fontFamily: FONT,
          outline: 'none', boxSizing: 'border-box',
        }}
      />
      {rightEl && (
        <div style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: theme.dimtext }}>
          {rightEl}
        </div>
      )}
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh', background: theme.bg, fontFamily: FONT,
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '24px 20px', position: 'relative', overflow: 'hidden',
    }}>
      <button onClick={toggleTheme} style={{
        position: 'absolute', top: 20, right: 20,
        background: theme.card, border: `1px solid ${theme.cardBorder}`,
        borderRadius: 12, padding: '8px 10px', cursor: 'pointer',
        display: 'flex', alignItems: 'center', color: theme.text,
      }}>
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {isDark && (
        <>
          <div style={{ position: 'absolute', top: -100, left: -100, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,77,109,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: -80, right: -80, width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,245,255,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
        </>
      )}

      <div style={{ maxWidth: 400, width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            width: 72, height: 72, borderRadius: 24, margin: '0 auto 16px',
            background: `linear-gradient(135deg, ${PINK}, #c0392b)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 8px 32px rgba(255,77,109,0.4)`,
          }}>
            <Search size={34} color="white" />
          </div>
          <h1 style={{ color: theme.text, fontSize: 30, fontWeight: 900, margin: '0 0 6px', letterSpacing: -0.8 }}>
            Found<span style={{ color: PINK }}>It</span> BIU
          </h1>
          <p style={{ color: theme.subtext, fontSize: 14, margin: 0 }}>
            Lost & found for <span style={{ color: CYAN, fontWeight: 700 }}>Benson Idahosa University</span>
          </p>
        </div>

        <div style={{ ...glassCard(theme), padding: '24px' }}>
          <div style={{ display: 'flex', background: theme.inputBg, borderRadius: 12, padding: 4, marginBottom: 22 }}>
            {(['signin', 'signup'] as Mode[]).map(m => (
              <button key={m} onClick={() => { setMode(m); setError(''); }} style={{
                flex: 1, padding: '9px', borderRadius: 10, border: 'none', cursor: 'pointer',
                fontFamily: FONT, fontSize: 13, fontWeight: 700,
                background: mode === m ? (isDark ? 'rgba(255,255,255,0.1)' : 'white') : 'transparent',
                color: mode === m ? theme.text : theme.dimtext,
                boxShadow: mode === m ? '0 2px 8px rgba(0,0,0,0.15)' : 'none',
                transition: 'all 0.2s',
              }}>
                {m === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {mode === 'signup' && inputRow(
              <User size={16} />, 'Full name', name, setName,
            )}
            {inputRow(<Mail size={16} />, 'Email address', email, setEmail, 'email')}
            {inputRow(
              <Lock size={16} />, 'Password', password, setPassword,
              showPass ? 'text' : 'password',
              <button onClick={() => setShowPass(p => !p)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.dimtext, display: 'flex' }}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            )}
          </div>

          {error && (
            <div style={{
              marginTop: 12, padding: '10px 12px', borderRadius: 10,
              background: 'rgba(255,77,109,0.1)', border: `1px solid ${PINK}33`,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <AlertCircle size={14} color={PINK} style={{ flexShrink: 0 }} />
              <span style={{ color: PINK, fontSize: 12, fontWeight: 600 }}>{error}</span>
            </div>
          )}

          <button onClick={handleEmailAuth} disabled={working} style={{
            width: '100%', padding: '14px', borderRadius: 14, border: 'none',
            background: working ? theme.card : `linear-gradient(135deg, ${PINK}, #e0304a)`,
            color: 'white', fontWeight: 800, fontSize: 15, fontFamily: FONT,
            cursor: working ? 'not-allowed' : 'pointer',
            boxShadow: working ? 'none' : `0 4px 20px rgba(255,77,109,0.35)`,
            marginTop: 14, transition: 'all 0.2s',
          }}>
            {working ? 'Please wait...' : mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '16px 0' }}>
            <div style={{ flex: 1, height: 1, background: theme.divider }} />
            <span style={{ color: theme.dimtext, fontSize: 12, fontWeight: 600 }}>OR</span>
            <div style={{ flex: 1, height: 1, background: theme.divider }} />
          </div>

          <button onClick={handleGoogle} style={{
            width: '100%', padding: '13px 20px',
            background: isDark ? 'rgba(255,255,255,0.07)' : 'white',
            border: `1.5px solid ${isDark ? 'rgba(255,255,255,0.13)' : 'rgba(0,0,0,0.1)'}`,
            borderRadius: 14, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            fontSize: 14, fontWeight: 700, color: theme.text, fontFamily: FONT,
            transition: 'all 0.2s',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>
        </div>

        <p style={{ color: theme.dimtext, fontSize: 11, margin: '16px 0 0', textAlign: 'center' }}>
          For BIU students only. By signing in you agree to our terms.
        </p>
      </div>
    </div>
  );
}
