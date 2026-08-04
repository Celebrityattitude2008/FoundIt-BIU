import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { collection, query, where, orderBy, limit, onSnapshot, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, GREEN, YELLOW, FONT, glassCard } from '../components/shared';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';
import ProUpgradeModal from '../components/ProUpgradeModal';
import {
  Frown, Target, CheckCircle, LayoutList, MessageCircle,
  User, CreditCard, Key, Zap, Smartphone, ShoppingBag,
  Shirt, Laptop, Backpack, Headphones, BookOpen, Package,
  ChevronRight, Inbox
} from 'lucide-react';

interface Item {
  id: string; type: 'lost' | 'found'; category: string;
  description: string; hostel: string; userName: string;
  createdAt: Timestamp; status: string;
}

const CAT_ICON: Record<string, React.ReactNode> = {
  'ID Card': <CreditCard size={22} />,
  'Keys': <Key size={22} />,
  'Charger': <Zap size={22} />,
  'Phone': <Smartphone size={22} />,
  'Wallet': <ShoppingBag size={22} />,
  'Clothes': <Shirt size={22} />,
  'Laptop': <Laptop size={22} />,
  'Bag': <Backpack size={22} />,
  'Earphones': <Headphones size={22} />,
  'Books': <BookOpen size={22} />,
  'Other': <Package size={22} />,
};

export default function HomePage() {
  const { profile } = useAuth();
  const { theme } = useTheme();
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
    return onSnapshot(q, snap => {
      setItems(snap.docs.map(d => ({ id: d.id, ...d.data() } as Item)));
    });
  }, [profile?.hostel]);

  useEffect(() => {
    const u1 = onSnapshot(query(collection(db, 'items'), where('status', '==', 'active')), s => {
      const lost = s.docs.filter(d => d.data().type === 'lost').length;
      const found = s.docs.filter(d => d.data().type === 'found').length;
      setStats(p => ({ ...p, lost, found }));
    });
    const u2 = onSnapshot(query(collection(db, 'items'), where('status', '==', 'resolved')), s => {
      setStats(p => ({ ...p, resolved: s.size }));
    });
    return () => { u1(); u2(); };
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const chatPath = `/group-chat/${profile?.gender === 'male' ? 'boys' : 'girls'}`;

  return (
    <div style={{ minHeight: '100vh', background: theme.bg, fontFamily: FONT, paddingBottom: 90 }}>
      <AppHeader />

      <div style={{ maxWidth: 480, margin: '0 auto', padding: '20px 16px' }}>
        <div style={{ marginBottom: 20 }}>
          <h2 style={{ color: theme.text, fontSize: 21, fontWeight: 900, margin: '0 0 3px', letterSpacing: -0.5 }}>
            {greeting}, {profile?.name?.split(' ')[0]} 👋
          </h2>
          <p style={{ color: theme.subtext, fontSize: 13, margin: 0 }}>
            {profile?.hostel} • Room {profile?.room}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 20 }}>
          {[
            { label: 'Lost', count: stats.lost, color: PINK, icon: <Frown size={20} color={PINK} /> },
            { label: 'Found', count: stats.found, color: CYAN, icon: <Target size={20} color={CYAN} /> },
            { label: 'Returned', count: stats.resolved, color: GREEN, icon: <CheckCircle size={20} color={GREEN} /> },
          ].map(s => (
            <div key={s.label} style={{ ...glassCard(theme), padding: '14px 10px', textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 5 }}>{s.icon}</div>
              <div style={{ color: s.color, fontSize: 22, fontWeight: 900, lineHeight: 1 }}>{s.count}</div>
              <div style={{ color: theme.dimtext, fontSize: 11, fontWeight: 600, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 22 }}>
          <button onClick={() => nav('/report')} style={{
            ...glassCard(theme) as any,
            padding: '18px 14px', cursor: 'pointer',
            border: `1.5px solid ${PINK}44`, borderRadius: 18, textAlign: 'left',
            background: `rgba(255,77,109,0.07)`,
          }}>
            <Frown size={28} color={PINK} style={{ marginBottom: 8 }} />
            <div style={{ color: PINK, fontWeight: 800, fontSize: 14 }}>Report Lost</div>
            <div style={{ color: theme.dimtext, fontSize: 11, marginTop: 2 }}>Something missing?</div>
          </button>
          <button onClick={() => nav('/report?type=found')} style={{
            ...glassCard(theme) as any,
            padding: '18px 14px', cursor: 'pointer',
            border: `1.5px solid ${CYAN}44`, borderRadius: 18, textAlign: 'left',
            background: `rgba(0,245,255,0.07)`,
          }}>
            <Target size={28} color={CYAN} style={{ marginBottom: 8 }} />
            <div style={{ color: CYAN, fontWeight: 800, fontSize: 14 }}>Report Found</div>
            <div style={{ color: theme.dimtext, fontSize: 11, marginTop: 2 }}>Found something?</div>
          </button>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 22, overflowX: 'auto', paddingBottom: 2 }}>
          {[
            { label: profile?.gender === 'male' ? 'Boys Chat' : 'Girls Chat', path: chatPath, color: PINK, icon: <MessageCircle size={13} /> },
            { label: 'All Feed', path: '/feed', color: CYAN, icon: <LayoutList size={13} /> },
            { label: 'Profile', path: '/profile', color: YELLOW, icon: <User size={13} /> },
          ].map(btn => (
            <button key={btn.path} onClick={() => nav(btn.path)} style={{
              padding: '7px 14px', borderRadius: 20,
              border: `1.5px solid ${btn.color}44`,
              background: `${btn.color}10`, color: btn.color, fontWeight: 700,
              fontSize: 12, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: FONT,
              display: 'flex', alignItems: 'center', gap: 5,
            }}>
              {btn.icon}{btn.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <h3 style={{ color: theme.text, fontSize: 16, fontWeight: 800, margin: 0 }}>In Your Hostel</h3>
          <button onClick={() => nav('/feed')} style={{
            background: 'none', border: 'none', color: PINK, fontSize: 12,
            fontWeight: 700, cursor: 'pointer', fontFamily: FONT,
            display: 'flex', alignItems: 'center', gap: 3,
          }}>
            See All <ChevronRight size={14} />
          </button>
        </div>

        {items.length === 0 ? (
          <div style={{ ...glassCard(theme), padding: '36px', textAlign: 'center' }}>
            <Inbox size={38} color={theme.dimtext} style={{ margin: '0 auto 10px' }} />
            <div style={{ color: theme.subtext, fontSize: 14 }}>Nothing lost in your hostel yet.</div>
            <div style={{ color: theme.dimtext, fontSize: 12, marginTop: 4 }}>Be the first to report!</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {items.map(item => (
              <div key={item.id} onClick={() => nav(`/chat/${item.id}`)} style={{
                ...glassCard(theme), padding: '14px', cursor: 'pointer',
                borderLeft: `3px solid ${item.type === 'lost' ? PINK : CYAN}`,
                transition: 'opacity 0.15s',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: 13, flexShrink: 0,
                    background: item.type === 'lost' ? `rgba(255,77,109,0.12)` : `rgba(0,245,255,0.12)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: item.type === 'lost' ? PINK : CYAN,
                  }}>
                    {CAT_ICON[item.category] || <Package size={20} />}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 3 }}>
                      <span style={{
                        fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 6,
                        background: item.type === 'lost' ? `rgba(255,77,109,0.16)` : `rgba(0,245,255,0.16)`,
                        color: item.type === 'lost' ? PINK : CYAN,
                        textTransform: 'uppercase', letterSpacing: 0.5,
                      }}>{item.type}</span>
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
                  <ChevronRight size={16} color={theme.dimtext} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
      <ProUpgradeModal />
    </div>
  );
}
