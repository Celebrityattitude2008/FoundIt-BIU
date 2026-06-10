import { useNavigate } from 'react-router';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { PINK, FONT } from './shared';
import { Moon, Sun, ArrowLeft, Search, ShieldCheck } from 'lucide-react';
import NotificationBell from './NotificationBell';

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
      padding: '12px 18px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      fontFamily: FONT,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {back ? (
          <button onClick={() => nav(-1)} style={{
            background: theme.card, border: `1px solid ${theme.cardBorder}`,
            borderRadius: 10, padding: '6px 8px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', color: theme.text,
          }}>
            <ArrowLeft size={18} />
          </button>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 11,
              background: `linear-gradient(135deg, ${PINK}, #c0392b)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 2px 12px rgba(255,77,109,0.4)`,
            }}>
              <Search size={17} color="white" />
            </div>
            <div>
              <div style={{ color: theme.text, fontWeight: 900, fontSize: 15, letterSpacing: -0.3, lineHeight: 1 }}>
                Found<span style={{ color: PINK }}>It</span> BIU
              </div>
              {isAdmin && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginTop: 1 }}>
                  <ShieldCheck size={9} color={PINK} />
                  <span style={{ fontSize: 9, color: PINK, fontWeight: 700, letterSpacing: 0.8 }}>ADMIN</span>
                </div>
              )}
            </div>
          </div>
        )}
        {title && (
          <span style={{ color: theme.text, fontWeight: 700, fontSize: 16 }}>{title}</span>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {right}
        {!back && <NotificationBell />}
        <button onClick={toggleTheme} style={{
          background: theme.card, border: `1px solid ${theme.cardBorder}`,
          borderRadius: 12, padding: '7px 10px', cursor: 'pointer',
          display: 'flex', alignItems: 'center', color: theme.text,
          transition: 'all 0.2s',
        }}>
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
}
