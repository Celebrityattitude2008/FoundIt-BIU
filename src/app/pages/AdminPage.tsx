import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import {
  collection, query, where, onSnapshot, orderBy,
  updateDoc, doc, addDoc, serverTimestamp, getDocs, deleteDoc
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, GREEN, YELLOW, FONT, glassCard } from '../components/shared';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';

interface Item {
  id: string; type: string; category: string; description: string;
  hostel: string; userName: string; status: string; createdAt: any;
}
interface Hostel { id: string; name: string; gender: string; }

type Tab = 'overview' | 'posts' | 'hostels';

export default function AdminPage() {
  const { user, profile, isAdmin } = useAuth();
  const { theme } = useTheme();
  const nav = useNavigate();
  const [tab, setTab] = useState<Tab>('overview');
  const [items, setItems] = useState<Item[]>([]);
  const [hostels, setHostels] = useState<Hostel[]>([]);
  const [stats, setStats] = useState({ pending: 0, active: 0, resolved: 0, users: 0 });
  const [newHostel, setNewHostel] = useState({ name: '', gender: 'male' as 'male' | 'female' });
  const [addingHostel, setAddingHostel] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    if (!isAdmin) { nav('/'); return; }
  }, [isAdmin]);

  useEffect(() => {
    const q = query(collection(db, 'items'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, snap => {
      const data = snap.docs.map(d => ({ id: d.id, ...d.data() } as Item));
      setItems(data);
      setStats(prev => ({
        ...prev,
        pending: data.filter(i => i.status === 'pending').length,
        active: data.filter(i => i.status === 'active').length,
        resolved: data.filter(i => i.status === 'resolved').length,
      }));
    });
    return unsub;
  }, []);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'hostels'), snap => {
      setHostels(snap.docs.map(d => ({ id: d.id, ...d.data() } as Hostel)));
    });
    return unsub;
  }, []);

  useEffect(() => {
    getDocs(collection(db, 'users')).then(snap => {
      setStats(prev => ({ ...prev, users: snap.size }));
    });
  }, []);

  const approve = async (id: string) => {
    await updateDoc(doc(db, 'items', id), { status: 'active' });
  };
  const reject = async (id: string) => {
    await updateDoc(doc(db, 'items', id), { status: 'rejected' });
  };
  const archive = async (id: string) => {
    await updateDoc(doc(db, 'items', id), { status: 'archived' });
  };

  const bulkApprove = async () => {
    await Promise.all(selected.map(id => updateDoc(doc(db, 'items', id), { status: 'active' })));
    setSelected([]);
  };
  const bulkReject = async () => {
    await Promise.all(selected.map(id => updateDoc(doc(db, 'items', id), { status: 'rejected' })));
    setSelected([]);
  };

  const addHostel = async () => {
    if (!newHostel.name.trim()) return;
    setAddingHostel(true);
    try {
      await addDoc(collection(db, 'hostels'), {
        name: newHostel.name.trim(),
        gender: newHostel.gender,
        campus: 'BIU Main',
        createdAt: serverTimestamp(),
        createdBy: user?.uid,
      });
      setNewHostel({ name: '', gender: 'male' });
    } finally {
      setAddingHostel(false);
    }
  };

  const deleteHostel = async (id: string) => {
    if (!confirm('Delete this hostel?')) return;
    await deleteDoc(doc(db, 'hostels', id));
  };

  const pendingItems = items.filter(i => i.status === 'pending');
  const color = PINK;

  const inputStyle = {
    width: '100%', padding: '12px 14px', borderRadius: 12,
    background: theme.inputBg, border: `1.5px solid ${theme.inputBorder}`,
    color: theme.text, fontSize: 14, fontFamily: FONT, outline: 'none',
    boxSizing: 'border-box' as const,
  };

  return (
    <div style={{ minHeight: '100vh', background: theme.bg, fontFamily: FONT, paddingBottom: 90 }}>
      <AppHeader title="Admin Panel" />

      <div style={{ maxWidth: 480, margin: '0 auto', padding: '16px 16px 0' }}>
        {!isAdmin ? (
          <div style={{ ...glassCard(theme), padding: '40px', textAlign: 'center' }}>
            <div style={{ fontSize: 40, marginBottom: 10 }}>🔒</div>
            <div style={{ color: theme.text, fontSize: 16, fontWeight: 700 }}>Admin access required</div>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', gap: 6, marginBottom: 20 }}>
              {(['overview', 'posts', 'hostels'] as Tab[]).map(t => (
                <button key={t} onClick={() => setTab(t)} style={{
                  flex: 1, padding: '9px 4px', borderRadius: 12, cursor: 'pointer',
                  fontFamily: FONT, fontSize: 12, fontWeight: 700, textTransform: 'capitalize',
                  border: `1.5px solid ${tab === t ? color : theme.cardBorder}`,
                  background: tab === t ? `${color}18` : theme.card,
                  color: tab === t ? color : theme.subtext,
                }}>
                  {t === 'overview' ? '📊' : t === 'posts' ? '📋' : '🏠'} {t}
                </button>
              ))}
            </div>

            {tab === 'overview' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  {[
                    { label: 'Users', value: stats.users, color: CYAN, icon: '👥' },
                    { label: 'Pending', value: stats.pending, color: YELLOW, icon: '⏳' },
                    { label: 'Active Posts', value: stats.active, color: GREEN, icon: '✅' },
                    { label: 'Resolved', value: stats.resolved, color: PINK, icon: '🎉' },
                  ].map(s => (
                    <div key={s.label} style={{ ...glassCard(theme), padding: '18px 14px' }}>
                      <div style={{ fontSize: 26, marginBottom: 6 }}>{s.icon}</div>
                      <div style={{ color: s.color, fontSize: 28, fontWeight: 900 }}>{s.value}</div>
                      <div style={{ color: theme.dimtext, fontSize: 12, fontWeight: 600 }}>{s.label}</div>
                    </div>
                  ))}
                </div>

                {pendingItems.length > 0 && (
                  <div style={{ ...glassCard(theme), padding: '16px', borderLeft: `3px solid ${YELLOW}` }}>
                    <div style={{ color: YELLOW, fontWeight: 800, fontSize: 14, marginBottom: 8 }}>
                      ⚠️ {pendingItems.length} post{pendingItems.length !== 1 ? 's' : ''} awaiting approval
                    </div>
                    <button onClick={() => setTab('posts')} style={{
                      padding: '8px 16px', borderRadius: 10, border: `1px solid ${YELLOW}44`,
                      background: `${YELLOW}18`, color: YELLOW, fontWeight: 700, fontSize: 12,
                      cursor: 'pointer', fontFamily: FONT,
                    }}>
                      Review Posts →
                    </button>
                  </div>
                )}

                <div style={{ ...glassCard(theme), padding: '16px' }}>
                  <div style={{ color: theme.text, fontWeight: 700, fontSize: 14, marginBottom: 10 }}>
                    📊 Hostel Breakdown
                  </div>
                  {hostels.map(h => {
                    const count = items.filter(i => i.hostel === h.name && i.status === 'active').length;
                    return (
                      <div key={h.id} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                        <span style={{ fontSize: 14, width: 20 }}>{h.gender === 'male' ? '👦' : '👧'}</span>
                        <span style={{ color: theme.subtext, fontSize: 13, flex: 1 }}>{h.name}</span>
                        <span style={{ color: PINK, fontWeight: 700, fontSize: 13 }}>{count} active</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {tab === 'posts' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {selected.length > 0 && (
                  <div style={{ ...glassCard(theme), padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ color: theme.subtext, fontSize: 13, flex: 1 }}>{selected.length} selected</span>
                    <button onClick={bulkApprove} style={{
                      padding: '7px 14px', borderRadius: 10, border: 'none',
                      background: `${GREEN}22`, color: GREEN, fontWeight: 700,
                      fontSize: 12, cursor: 'pointer', fontFamily: FONT,
                    }}>✅ Approve All</button>
                    <button onClick={bulkReject} style={{
                      padding: '7px 14px', borderRadius: 10, border: 'none',
                      background: `${PINK}22`, color: PINK, fontWeight: 700,
                      fontSize: 12, cursor: 'pointer', fontFamily: FONT,
                    }}>❌ Reject All</button>
                  </div>
                )}

                {items.filter(i => ['pending', 'active', 'rejected'].includes(i.status)).map(item => (
                  <div key={item.id} style={{
                    ...glassCard(theme), padding: '14px',
                    borderLeft: `3px solid ${
                      item.status === 'pending' ? YELLOW :
                      item.status === 'active' ? GREEN : PINK
                    }`,
                    opacity: item.status === 'rejected' ? 0.6 : 1,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <input type="checkbox"
                        checked={selected.includes(item.id)}
                        onChange={e => setSelected(prev =>
                          e.target.checked ? [...prev, item.id] : prev.filter(id => id !== item.id)
                        )}
                        style={{ marginTop: 3 }}
                      />
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', gap: 6, marginBottom: 4 }}>
                          <span style={{
                            fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 6,
                            background: item.type === 'lost' ? `rgba(255,77,109,0.18)` : `rgba(0,245,255,0.18)`,
                            color: item.type === 'lost' ? PINK : CYAN, textTransform: 'uppercase',
                          }}>{item.type}</span>
                          <span style={{ color: theme.dimtext, fontSize: 11 }}>{item.category}</span>
                          <span style={{
                            fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 6,
                            background: item.status === 'pending' ? `${YELLOW}22` : item.status === 'active' ? `${GREEN}22` : `${PINK}22`,
                            color: item.status === 'pending' ? YELLOW : item.status === 'active' ? GREEN : PINK,
                          }}>{item.status.toUpperCase()}</span>
                        </div>
                        <div style={{ color: theme.text, fontSize: 13, fontWeight: 600 }}>{item.description}</div>
                        <div style={{ color: theme.dimtext, fontSize: 11, marginTop: 2 }}>
                          {item.hostel} • {item.userName}
                        </div>
                        {item.status === 'pending' && (
                          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                            <button onClick={() => approve(item.id)} style={{
                              padding: '6px 14px', borderRadius: 10, border: 'none',
                              background: `${GREEN}22`, color: GREEN, fontWeight: 700,
                              fontSize: 12, cursor: 'pointer', fontFamily: FONT,
                            }}>✅ Approve</button>
                            <button onClick={() => reject(item.id)} style={{
                              padding: '6px 14px', borderRadius: 10, border: 'none',
                              background: `${PINK}22`, color: PINK, fontWeight: 700,
                              fontSize: 12, cursor: 'pointer', fontFamily: FONT,
                            }}>❌ Reject</button>
                            <button onClick={() => archive(item.id)} style={{
                              padding: '6px 14px', borderRadius: 10, border: 'none',
                              background: theme.card, color: theme.subtext, fontWeight: 700,
                              fontSize: 12, cursor: 'pointer', fontFamily: FONT,
                            }}>📦 Archive</button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {items.length === 0 && (
                  <div style={{ ...glassCard(theme), padding: '40px', textAlign: 'center' }}>
                    <div style={{ fontSize: 36, marginBottom: 10 }}>🎉</div>
                    <div style={{ color: theme.subtext }}>No posts yet.</div>
                  </div>
                )}
              </div>
            )}

            {tab === 'hostels' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ ...glassCard(theme), padding: '20px' }}>
                  <div style={{ color: theme.text, fontWeight: 800, fontSize: 15, marginBottom: 14 }}>
                    ➕ Add New Hostel
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <input style={inputStyle} placeholder="Hostel name (e.g. Grace Hall)"
                      value={newHostel.name}
                      onChange={e => setNewHostel(n => ({ ...n, name: e.target.value }))} />
                    <div style={{ display: 'flex', gap: 8 }}>
                      {(['male', 'female'] as const).map(g => (
                        <button key={g} onClick={() => setNewHostel(n => ({ ...n, gender: g }))} style={{
                          flex: 1, padding: '10px', borderRadius: 10, cursor: 'pointer',
                          border: `1.5px solid ${newHostel.gender === g ? PINK : theme.cardBorder}`,
                          background: newHostel.gender === g ? `${PINK}15` : theme.card,
                          color: newHostel.gender === g ? PINK : theme.subtext,
                          fontWeight: 700, fontSize: 13, fontFamily: FONT,
                        }}>
                          {g === 'male' ? '👦 Boys' : '👧 Girls'}
                        </button>
                      ))}
                    </div>
                    <button onClick={addHostel} disabled={!newHostel.name.trim() || addingHostel} style={{
                      padding: '12px', borderRadius: 12, border: 'none',
                      background: newHostel.name.trim() ? `linear-gradient(135deg, ${PINK}, #e0304a)` : theme.card,
                      color: 'white', fontWeight: 800, fontSize: 14, cursor: 'pointer', fontFamily: FONT,
                    }}>
                      {addingHostel ? 'Adding...' : 'Add Hostel'}
                    </button>
                  </div>
                </div>

                <div style={{ color: theme.subtext, fontSize: 12, fontWeight: 700, marginBottom: -4 }}>
                  EXISTING HOSTELS ({hostels.length})
                </div>

                {hostels.map(h => (
                  <div key={h.id} style={{ ...glassCard(theme), padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 22 }}>{h.gender === 'male' ? '👦' : '👧'}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: theme.text, fontWeight: 700, fontSize: 14 }}>{h.name}</div>
                      <div style={{ color: theme.dimtext, fontSize: 11 }}>
                        {h.gender === 'male' ? 'Boys' : 'Girls'} Hostel
                      </div>
                    </div>
                    <button onClick={() => deleteHostel(h.id)} style={{
                      padding: '6px 10px', borderRadius: 8, border: `1px solid ${PINK}33`,
                      background: 'none', color: PINK, fontSize: 12, cursor: 'pointer', fontFamily: FONT,
                    }}>
                      🗑️
                    </button>
                  </div>
                ))}

                {hostels.length === 0 && (
                  <div style={{ ...glassCard(theme), padding: '30px', textAlign: 'center' }}>
                    <div style={{ color: theme.subtext, fontSize: 13 }}>No hostels added yet.</div>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
