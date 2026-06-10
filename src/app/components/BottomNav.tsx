import { useNavigate, useLocation } from 'react-router';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { PINK, FONT } from './shared';
import { Home, LayoutList, PlusCircle, MessageCircle, User, ShieldCheck } from 'lucide-react';

const baseItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/feed', icon: LayoutList, label: 'Feed' },
  { path: '/report', icon: PlusCircle, label: 'Report', center: true },
  { path: '/group-chat/boys', icon: MessageCircle, label: 'Chat', matchPrefix: '/group-chat' },
  { path: '/profile', icon: User, label: 'Profile' },
];

export default function BottomNav() {
  const nav = useNavigate();
  const loc = useLocation();
  const { theme } = useTheme();
  const { isAdmin, profile } = useAuth();

  const items = isAdmin
    ? [...baseItems, { path: '/admin', icon: ShieldCheck, label: 'Admin' }]
    : baseItems;

  const chatPath = `/group-chat/${profile?.gender === 'male' ? 'boys' : 'girls'}`;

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
        const Icon = item.icon;
        const resolvedPath = item.path === '/group-chat/boys' ? chatPath : item.path;
        const active = item.matchPrefix
          ? loc.pathname.startsWith(item.matchPrefix)
          : loc.pathname === item.path || (item.path === '/chat' && loc.pathname.startsWith('/chat'));

        if (item.center) {
          return (
            <button key={item.path} onClick={() => nav(item.path)} style={{
              width: 52, height: 52, borderRadius: 18,
              background: `linear-gradient(135deg, ${PINK}, #e8354f)`,
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 4px 20px rgba(255,77,109,0.45)`,
              transform: 'translateY(-8px)',
              transition: 'transform 0.2s',
            }}>
              <Icon size={24} color="white" />
            </button>
          );
        }

        return (
          <button key={item.path} onClick={() => nav(resolvedPath)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 3, background: 'none', border: 'none', cursor: 'pointer',
            padding: '4px 10px', transition: 'all 0.2s',
          }}>
            <Icon
              size={20}
              color={active ? PINK : theme.dimtext}
              style={{ filter: active ? `drop-shadow(0 0 6px ${PINK}88)` : 'none', transition: 'all 0.2s' }}
            />
            <span style={{
              fontSize: 10, fontWeight: 700,
              color: active ? PINK : theme.dimtext,
              transition: 'color 0.2s', letterSpacing: 0.2,
            }}>
              {item.label}
            </span>
            {active && (
              <div style={{
                width: 4, height: 4, borderRadius: 2,
                background: PINK, boxShadow: `0 0 6px ${PINK}`,
              }} />
            )}
          </button>
        );
      })}
    </nav>
  );
}
