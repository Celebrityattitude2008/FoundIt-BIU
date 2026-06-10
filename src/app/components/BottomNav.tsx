import { useNavigate, useLocation } from 'react-router';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { PINK, CYAN, FONT } from './shared';

const navItems = [
  { path: '/', icon: '🏠', label: 'Home' },
  { path: '/feed', icon: '📋', label: 'Feed' },
  { path: '/report', icon: '➕', label: 'Report', center: true },
  { path: '/group-chat/boys', icon: '💬', label: 'Chat' },
  { path: '/profile', icon: '👤', label: 'Profile' },
];

export default function BottomNav() {
  const nav = useNavigate();
  const loc = useLocation();
  const { theme, isDark } = useTheme();
  const { isAdmin } = useAuth();

  const items = isAdmin
    ? [...navItems, { path: '/admin', icon: '🛡️', label: 'Admin' }]
    : navItems;

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 480,
      background: theme.navBg,
      borderTop: `1px solid ${theme.navBorder}`,
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-around',
      padding: '8px 0 20px',
      zIndex: 100,
      fontFamily: FONT,
    }}>
      {items.map(item => {
        const active = loc.pathname === item.path ||
          (item.path === '/group-chat/boys' && loc.pathname.startsWith('/group-chat')) ||
          (item.path === '/chat' && loc.pathname.startsWith('/chat'));

        if (item.center) {
          return (
            <button key={item.path} onClick={() => nav(item.path)} style={{
              width: 54, height: 54, borderRadius: 18,
              background: `linear-gradient(135deg, ${PINK}, #ff6b8a)`,
              border: 'none', cursor: 'pointer', fontSize: 22,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 4px 20px rgba(255,77,109,0.45)`,
              transform: 'translateY(-8px)',
              transition: 'transform 0.2s',
            }}>
              {item.icon}
            </button>
          );
        }

        return (
          <button key={item.path} onClick={() => nav(item.path)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 3, background: 'none', border: 'none', cursor: 'pointer',
            padding: '4px 12px',
            transition: 'all 0.2s',
          }}>
            <span style={{ fontSize: 20, filter: active ? `drop-shadow(0 0 8px ${PINK})` : 'none' }}>
              {item.icon}
            </span>
            <span style={{
              fontSize: 10, fontWeight: 700,
              color: active ? PINK : theme.dimtext,
              transition: 'color 0.2s',
              letterSpacing: 0.3,
            }}>
              {item.label}
            </span>
            {active && (
              <div style={{
                width: 4, height: 4, borderRadius: 2,
                background: PINK,
                boxShadow: `0 0 6px ${PINK}`,
              }} />
            )}
          </button>
        );
      })}
    </nav>
  );
}
