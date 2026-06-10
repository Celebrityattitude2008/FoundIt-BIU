import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { collection, query, where, orderBy, limit, onSnapshot, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, GREEN, YELLOW, FONT, glassCard } from '../components/shared';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';

interface Item {
  id: string;
  type: 'lost' | 'found';
  category: string;
  description: string;
  hostel: string;
  userName: string;
  createdAt: Timestamp;
  status: 'active' | 'resolved';
}

export default function HomePage() {
  const { profile } = useAuth();
  const { theme, isDark } = useTheme();
  const nav = useNavigate();
  const [items, setItems] = useState<Item[]>([]);
  const [stats, setStats] = useState({ lost: 0, found: 0, resolved: 0 });

  useEffect(() => {
    if (!profile?.hostel) return;
    const q = query(
      collection(db, 'items'),
      where('hostel', '==', profile.hostel),
      where('status', '==', 'active'),
      orderBy('createdAt', 'desc'),
      limit(10)
    );
    const unsub = onSnapshot(q, snap => {
      const data = snap.docs.map(d => ({ id: d.id, ...d.data() } as Item));
      setItems(data);
    });
    return unsub;
  }, [profile?.hostel]);

  useEffect(() => {
    const q = query(collection(db, 'items'), where('status', '==', 'active'));
    const qR = query(collection(db, 'items'), where('status', '==', 'resolved'));
    const u1 = onSnapshot(q, s => {
      const lost = s.docs.filter(d => d.data().type === 'lost').length;
      const found = s.docs.filter(d => d.data().type === 'found').length;
      setStats(p => ({ ...p, lost, found }));
    });
    const u2 = onSnapshot(qR, s => setStats(p => ({ ...p, resolved: s.size })));
    return () => { u1(); u2(); };
  }, []);

  const CATEGORIES: Record<string, string> = {
    'ID Card': '🪪', 'Keys': '🔑', 'Charger': '🔌', 'Phone': '📱',
    'Wallet': '👜', 'Clothes': '👕', 'Laptop': '💻', 'Bag': '🎒',
    'Earphones': '🎧', 'Books': '📚', 'Other': '📦',
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div style={{ minHeight: '100vh', background: theme.bg, fontFamily: FONT, paddingBottom: 90 }}>
      <AppHeader />

      <div style={{ maxWidth: 480, margin: '0 auto', padding: '20px 16px' }}>
        <div style={{ marginBottom: 20 }}>
          <h2 style={{ color: theme.text, fontSize: 22, fontWeight: 900, margin: '0 0 2px', letterSpacing: -0.5 }}>
            {greeting}, {profile?.name?.split(' ')[0]} 👋
          </h2>
          <p style={{ color: theme.subtext, fontSize: 13, margin: 0 }}>
            {profile?.hostel} • {profile?.room}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 22 }}>
          {[
            { label: 'Lost', count: stats.lost, color: PINK, icon: '😟' },
            { label: 'Found', count: stats.found, color: CYAN, icon: '🎯' },
            { label: 'Returned', count: stats.resolved, color: GREEN, icon: '✅' },
          ].map(s => (
            <div key={s.label} style={{ ...glassCard(theme), padding: '14px 10px', textAlign: 'center' }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ color: s.color, fontSize: 22, fontWeight: 900 }}>{s.count}</div>
              <div style={{ color: theme.dimtext, fontSize: 11, fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
          <button onClick={() => nav('/report')} style={{
            ...glassCard(theme) as any,
            padding: '18px 14px', cursor: 'pointer', border: `1.5px solid ${PINK}55`,
            borderRadius: 18, textAlign: 'left',
            background: isDark ? `rgba(255,77,109,0.08)` : `rgba(255,77,109,0.06)`,
          }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>😟</div>
            <div style={{ color: PINK, fontWeight: 800, fontSize: 14 }}>Report Lost</div>
            <div style={{ color: theme.dimtext, fontSize: 11, marginTop: 2 }}>Something missing?</div>
          </button>
          <button onClick={() => nav('/report?type=found')} style={{
            ...glassCard(theme) as any,
            padding: '18px 14px', cursor: 'pointer', border: `1.5px solid ${CYAN}55`,
            borderRadius: 18, textAlign: 'left',
            background: isDark ? `rgba(0,245,255,0.08)` : `rgba(0,245,255,0.06)`,
          }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>🎯</div>
            <div style={{ color: CYAN, fontWeight: 800, fontSize: 14 }}>Report Found</div>
            <div style={{ color: theme.dimtext, fontSize: 11, marginTop: 2 }}>Found something?</div>
          </button>
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 22, overflowX: 'auto', paddingBottom: 4 }}>
          {[
            { label: profile?.gender === 'male' ? '👦 Boys Chat' : '👧 Girls Chat',
              path: `/group-chat/${profile?.gender === 'male' ? 'boys' : 'girls'}`,
              color: PINK },
            { label: '📋 All Feed', path: '/feed', color: CYAN },
            { label: '👤 Profile', path: '/profile', color: YELLOW },
          ].map(btn => (
            <button key={btn.path} onClick={() => nav(btn.path)} style={{
              padding: '8px 16px', borderRadius: 20, border: `1.5px solid ${btn.color}44`,
              background: `${btn.color}11`, color: btn.color, fontWeight: 700,
              fontSize: 12, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: FONT,
            }}>
              {btn.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <h3 style={{ color: theme.text, fontSize: 16, fontWeight: 800, margin: 0 }}>
            In Your Hostel
          </h3>
          <button onClick={() => nav('/feed')} style={{
            background: 'none', border: 'none', color: PINK, fontSize: 12,
            fontWeight: 700, cursor: 'pointer', fontFamily: FONT,
          }}>
            See All →
          </button>
        </div>

        {items.length === 0 ? (
          <div style={{ ...glassCard(theme), padding: '32px', textAlign: 'center' }}>
            <div style={{ fontSize: 40, marginBottom: 10 }}>🕊️</div>
            <div style={{ color: theme.subtext, fontSize: 14 }}>Nothing lost in your hostel yet.</div>
            <div style={{ color: theme.dimtext, fontSize: 12, marginTop: 4 }}>Be the first to report!</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {items.map(item => (
              <div key={item.id}
                onClick={() => nav(`/chat/${item.id}`)}
                style={{
                  ...glassCard(theme),
                  padding: '16px', cursor: 'pointer',
                  borderLeft: `3px solid ${item.type === 'lost' ? PINK : CYAN}`,
                  transition: 'transform 0.15s',
                }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 14,
                    background: item.type === 'lost' ? `rgba(255,77,109,0.15)` : `rgba(0,245,255,0.15)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
                    flexShrink: 0,
                  }}>
                    {CATEGORIES[item.category] || '📦'}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                      <span style={{
                        fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 6,
                        background: item.type === 'lost' ? `rgba(255,77,109,0.18)` : `rgba(0,245,255,0.18)`,
                        color: item.type === 'lost' ? PINK : CYAN,
                        textTransform: 'uppercase', letterSpacing: 0.5,
                      }}>
                        {item.type}
                      </span>
                      <span style={{ color: theme.dimtext, fontSize: 11 }}>{item.category}</span>
                    </div>
                    <div style={{ color: theme.text, fontSize: 13, fontWeight: 600,
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.description}
                    </div>
                    <div style={{ color: theme.dimtext, fontSize: 11, marginTop: 2 }}>
                      {item.userName} • {item.createdAt?.toDate?.()?.toLocaleDateString?.() || 'Today'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
