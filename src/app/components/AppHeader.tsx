import { useNavigate } from 'react-router';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { PINK, FONT } from './shared';

interface Props {
  title?: string;
  back?: boolean;
  right?: React.ReactNode;
}

export default function AppHeader({ title, back, right }: Props) {
  const { theme, isDark, toggleTheme } = useTheme();
  const { isAdmin } = useAuth();
  const nav = useNavigate();

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: theme.headerBg,
      borderBottom: `1px solid ${theme.headerBorder}`,
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      padding: '14px 20px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      fontFamily: FONT,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {back ? (
          <button onClick={() => nav(-1)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: 20, color: theme.text, padding: '4px 8px 4px 0',
          }}>←</button>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 22, filter: `drop-shadow(0 0 10px rgba(255,77,109,0.6))` }}>🔍</span>
            <div>
              <div style={{ color: theme.text, fontWeight: 900, fontSize: 16, letterSpacing: -0.3 }}>
                Found<span style={{ color: PINK }}>It</span> BIU
              </div>
              {isAdmin && (
                <div style={{ fontSize: 9, color: PINK, fontWeight: 700, letterSpacing: 1 }}>ADMIN</div>
              )}
            </div>
          </div>
        )}
        {title && (
          <span style={{ color: theme.text, fontWeight: 700, fontSize: 17 }}>{title}</span>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {right}
        <button onClick={toggleTheme} style={{
          background: theme.card, border: `1px solid ${theme.cardBorder}`,
          borderRadius: 12, padding: '6px 10px', cursor: 'pointer',
          fontSize: 16, transition: 'all 0.2s',
        }}>
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
