import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { collection, query, where, orderBy, onSnapshot, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, FONT, glassCard } from '../components/shared';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';
import {
  Search, Frown, Target, CreditCard, Key, Zap, Smartphone,
  ShoppingBag, Shirt, Laptop, Backpack, Headphones, BookOpen,
  Package, ChevronRight, SlidersHorizontal, Sparkles
} from 'lucide-react';

interface Item {
  id: string; type: 'lost' | 'found'; category: string;
  description: string; hostel: string; location: string;
  userName: string; photos: string[];
  createdAt: Timestamp; status: string;
}

const CATEGORIES = ['All', 'ID Card', 'Keys', 'Charger', 'Phone', 'Wallet', 'Clothes', 'Laptop', 'Bag', 'Earphones', 'Books', 'Other'];

const CAT_ICON: Record<string, React.ReactNode> = {
  'ID Card': <CreditCard size={14} />, 'Keys': <Key size={14} />,
  'Charger': <Zap size={14} />, 'Phone': <Smartphone size={14} />,
  'Wallet': <ShoppingBag size={14} />, 'Clothes': <Shirt size={14} />,
  'Laptop': <Laptop size={14} />, 'Bag': <Backpack size={14} />,
  'Earphones': <Headphones size={14} />, 'Books': <BookOpen size={14} />,
  'Other': <Package size={14} />, 'All': <Sparkles size={14} />,
};

const CAT_ICON_LG: Record<string, React.ReactNode> = {
  'ID Card': <CreditCard size={26} />, 'Keys': <Key size={26} />,
  'Charger': <Zap size={26} />, 'Phone': <Smartphone size={26} />,
  'Wallet': <ShoppingBag size={26} />, 'Clothes': <Shirt size={26} />,
  'Laptop': <Laptop size={26} />, 'Bag': <Backpack size={26} />,
  'Earphones': <Headphones size={26} />, 'Books': <BookOpen size={26} />,
  'Other': <Package size={26} />,
};

export default function FeedPage() {
  const { theme } = useTheme();
  const nav = useNavigate();
  const [items, setItems] = useState<Item[]>([]);
  const [filter, setFilter] = useState<'all' | 'lost' | 'found'>('all');
  const [catFilter, setCatFilter] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const q = query(
      collection(db, 'items'),
      where('status', 'in', ['active', 'pending']),
      orderBy('createdAt', 'desc')
    );
    return onSnapshot(q, snap => {
      setItems(snap.docs.map(d => ({ id: d.id, ...d.data() } as Item)));
    });
  }, []);

  const filtered = items.filter(item => {
    if (filter !== 'all' && item.type !== filter) return false;
    if (catFilter !== 'All' && item.category !== catFilter) return false;
    if (search && !item.description.toLowerCase().includes(search.toLowerCase())
      && !item.category.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ minHeight: '100vh', background: theme.bg, fontFamily: FONT, paddingBottom: 90 }}>
      <AppHeader title="Live Feed" />

      <div style={{ maxWidth: 480, margin: '0 auto', padding: '14px 16px 0' }}>
        <div style={{ position: 'relative', marginBottom: 12 }}>
          <Search size={16} color={theme.dimtext} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
          <input
            placeholder="Search items..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: '100%', padding: '12px 16px 12px 40px',
              borderRadius: 14,
              background: theme.inputBg, border: `1.5px solid ${theme.inputBorder}`,
              color: theme.text, fontSize: 14, fontFamily: FONT,
              outline: 'none', boxSizing: 'border-box',
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          {(['all', 'lost', 'found'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '7px 14px', borderRadius: 20, cursor: 'pointer', fontFamily: FONT,
              border: `1.5px solid ${filter === f ? (f === 'lost' ? PINK : f === 'found' ? CYAN : 'rgba(255,255,255,0.2)') : theme.cardBorder}`,
              background: filter === f ? (f === 'lost' ? `${PINK}18` : f === 'found' ? `${CYAN}18` : 'rgba(255,255,255,0.06)') : theme.card,
              color: filter === f ? (f === 'lost' ? PINK : f === 'found' ? CYAN : theme.text) : theme.subtext,
              fontWeight: 700, fontSize: 12,
              display: 'flex', alignItems: 'center', gap: 5,
            }}>
              {f === 'all' ? <Sparkles size={12} /> : f === 'lost' ? <Frown size={12} /> : <Target size={12} />}
              {f === 'all' ? 'All' : f === 'lost' ? 'Lost' : 'Found'}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', marginBottom: 14, paddingBottom: 4 }}>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCatFilter(c)} style={{
              padding: '5px 11px', borderRadius: 16, cursor: 'pointer', whiteSpace: 'nowrap',
              fontFamily: FONT, fontSize: 11, fontWeight: 700,
              border: `1.5px solid ${catFilter === c ? PINK : theme.cardBorder}`,
              background: catFilter === c ? `${PINK}15` : theme.card,
              color: catFilter === c ? PINK : theme.dimtext,
              display: 'flex', alignItems: 'center', gap: 4,
            }}>
              {CAT_ICON[c] || <Package size={12} />} {c}
            </button>
          ))}
        </div>

        <div style={{ color: theme.dimtext, fontSize: 12, marginBottom: 12, fontWeight: 600 }}>
          {filtered.length} item{filtered.length !== 1 ? 's' : ''}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.length === 0 ? (
            <div style={{ ...glassCard(theme), padding: '40px', textAlign: 'center' }}>
              <Package size={38} color={theme.dimtext} style={{ margin: '0 auto 10px' }} />
              <div style={{ color: theme.subtext, fontSize: 14 }}>No items match your filter.</div>
            </div>
          ) : filtered.map(item => (
            <div key={item.id} onClick={() => nav(`/chat/${item.id}`)} style={{
              ...glassCard(theme), padding: '14px', cursor: 'pointer',
              borderLeft: `3px solid ${item.type === 'lost' ? PINK : CYAN}`,
            }}>
              <div style={{ display: 'flex', gap: 12 }}>
                {item.photos?.[0] ? (
                  <img src={item.photos[0]} style={{ width: 54, height: 54, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }} />
                ) : (
                  <div style={{
                    width: 54, height: 54, borderRadius: 12, flexShrink: 0,
                    background: item.type === 'lost' ? `rgba(255,77,109,0.12)` : `rgba(0,245,255,0.12)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: item.type === 'lost' ? PINK : CYAN,
                  }}>
                    {CAT_ICON_LG[item.category] || <Package size={26} />}
                  </div>
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
                    <span style={{
                      fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 6,
                      background: item.type === 'lost' ? `rgba(255,77,109,0.16)` : `rgba(0,245,255,0.16)`,
                      color: item.type === 'lost' ? PINK : CYAN,
                      textTransform: 'uppercase', letterSpacing: 0.5,
                    }}>{item.type}</span>
                    <span style={{ color: theme.dimtext, fontSize: 11 }}>{item.category}</span>
                    {item.status === 'pending' && (
                      <span style={{ fontSize: 10, color: '#ffd93d', background: 'rgba(255,217,61,0.15)', padding: '1px 6px', borderRadius: 5, fontWeight: 700 }}>
                        PENDING
                      </span>
                    )}
                  </div>
                  <div style={{ color: theme.text, fontSize: 13, fontWeight: 600,
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.description}
                  </div>
                  <div style={{ color: theme.dimtext, fontSize: 11, marginTop: 3 }}>
                    {item.hostel} • {item.userName}
                  </div>
                </div>
                <ChevronRight size={16} color={theme.dimtext} style={{ flexShrink: 0, marginTop: 4 }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
