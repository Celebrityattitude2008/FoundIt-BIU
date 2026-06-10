import { useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, GREEN, YELLOW, FONT, glassCard } from '../components/shared';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';

export default function ProfilePage() {
  const { user, profile, logout, isAdmin } = useAuth();
  const { theme, isDark, toggleTheme } = useTheme();
  const nav = useNavigate();
  const [stats, setStats] = useState({ posted: 0, resolved: 0 });

  useEffect(() => {
    if (!user) return;
    Promise.all([
      getDocs(query(collection(db, 'items'), where('userId', '==', user.uid))),
      getDocs(query(collection(db, 'items'), where('userId', '==', user.uid), where('status', '==', 'resolved'))),
    ]).then(([all, resolved]) => {
      setStats({ posted: all.size, resolved: resolved.size });
    });
  }, [user]);

  const handleLogout = async () => {
    await logout();
    nav('/auth');
  };

  const reputationBadge = () => {
    const r = profile?.reputation || 0;
    if (r >= 20) return { label: '🏆 Guardian', color: YELLOW };
    if (r >= 10) return { label: '⭐ Trusted', color: CYAN };
    if (r >= 5) return { label: '✅ Verified', color: GREEN };
    return { label: '🌱 New', color: theme.subtext };
  };

  const badge = reputationBadge();

  const menuItems = [
    { icon: '📋', label: 'My Reports', action: () => nav('/feed'), desc: `${stats.posted} total posts` },
    { icon: '✅', label: 'Items Returned', action: () => {}, desc: `${stats.resolved} resolved` },
    { icon: isDark ? '☀️' : '🌙', label: isDark ? 'Switch to Light' : 'Switch to Dark', action: toggleTheme, desc: 'Toggle theme' },
    { icon: '💬', label: 'Group Chat', action: () => nav(`/group-chat/${profile?.gender === 'male' ? 'boys' : 'girls'}`), desc: 'Your hostel group' },
    ...(isAdmin ? [{ icon: '🛡️', label: 'Admin Panel', action: () => nav('/admin'), desc: 'Manage the app' }] : []),
  ];

  return (
    <div style={{ minHeight: '100vh', background: theme.bg, fontFamily: FONT, paddingBottom: 90 }}>
      <AppHeader title="Profile" />

      <div style={{ maxWidth: 480, margin: '0 auto', padding: '24px 16px' }}>
        <div style={{ ...glassCard(theme), padding: '28px 24px', marginBottom: 16, textAlign: 'center' }}>
          <div style={{
            width: 80, height: 80, borderRadius: 26, margin: '0 auto 16px',
            background: `linear-gradient(135deg, ${PINK}, #c0392b)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 32, fontWeight: 900,
            boxShadow: `0 6px 24px rgba(255,77,109,0.35)`,
            overflow: 'hidden',
          }}>
            {profile?.photoURL
              ? <img src={profile.photoURL} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : profile?.name?.[0]?.toUpperCase() || '?'}
          </div>

          <h2 style={{ color: theme.text, fontSize: 22, fontWeight: 900, margin: '0 0 4px' }}>
            {profile?.name || 'Student'}
          </h2>
          <div style={{ color: theme.subtext, fontSize: 13, marginBottom: 8 }}>
            {profile?.matric} • {profile?.email}
          </div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '5px 14px', borderRadius: 20,
            background: `${badge.color}18`, border: `1px solid ${badge.color}44`,
          }}>
            <span style={{ color: badge.color, fontSize: 13, fontWeight: 700 }}>{badge.label}</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 16 }}>
          {[
            { label: 'Hostel', value: profile?.hostel || '—', color: PINK },
            { label: 'Room', value: profile?.room || '—', color: CYAN },
            { label: 'Plan', value: profile?.plan === 'pro' ? '💎 Pro' : '🟢 Free', color: GREEN },
          ].map(s => (
            <div key={s.label} style={{ ...glassCard(theme), padding: '14px 10px', textAlign: 'center' }}>
              <div style={{ color: s.color, fontSize: 14, fontWeight: 800, marginBottom: 2 }}>{s.value}</div>
              <div style={{ color: theme.dimtext, fontSize: 10, fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
          {[
            { label: 'Posts Made', value: stats.posted, color: PINK, icon: '📋' },
            { label: 'Items Returned', value: stats.resolved, color: GREEN, icon: '✅' },
          ].map(s => (
            <div key={s.label} style={{ ...glassCard(theme), padding: '16px', textAlign: 'center' }}>
              <div style={{ fontSize: 24, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ color: s.color, fontSize: 26, fontWeight: 900 }}>{s.value}</div>
              <div style={{ color: theme.dimtext, fontSize: 11, fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ ...glassCard(theme), padding: '8px 0', marginBottom: 16 }}>
          {menuItems.map((item, i) => (
            <button key={item.label} onClick={item.action} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '14px 20px', background: 'none', border: 'none',
              cursor: 'pointer', fontFamily: FONT, width: '100%', textAlign: 'left',
              borderBottom: i < menuItems.length - 1 ? `1px solid ${theme.divider}` : 'none',
            }}>
              <span style={{ fontSize: 20, width: 28, textAlign: 'center' }}>{item.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ color: theme.text, fontSize: 14, fontWeight: 600 }}>{item.label}</div>
                <div style={{ color: theme.dimtext, fontSize: 12 }}>{item.desc}</div>
              </div>
              <span style={{ color: theme.dimtext, fontSize: 16 }}>›</span>
            </button>
          ))}
        </div>

        <button onClick={handleLogout} style={{
          width: '100%', padding: '14px', borderRadius: 16, cursor: 'pointer',
          background: 'rgba(255,77,109,0.08)', border: `1.5px solid ${PINK}33`,
          color: PINK, fontWeight: 800, fontSize: 15, fontFamily: FONT,
        }}>
          🚪 Sign Out
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
