import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import {
  collection, query, orderBy, onSnapshot,
  updateDoc, doc, addDoc, serverTimestamp, getDocs, deleteDoc
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, GREEN, YELLOW, FONT, glassCard } from '../components/shared';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';
import { createNotification } from '@/lib/notifications';
import {
  BarChart2, ClipboardList, Building2, Check, X, Archive,
  Users, Clock, CheckCircle, Frown, Target, Plus, Trash2,
  AlertTriangle, Lock, ShieldAlert
} from 'lucide-react';

interface Item {
  id: string; type: string; category: string; description: string;
  hostel: string; userName: string; status: string; createdAt: any; userId: string;
}
interface Hostel { id: string; name: string; gender: string; }
type Tab = 'overview' | 'posts' | 'hostels';

export default function AdminPage() {
  const { user, isAdmin } = useAuth();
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
    const unsub = onSnapshot(query(collection(db, 'items'), orderBy('createdAt', 'desc')), snap => {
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
    return onSnapshot(collection(db, 'hostels'), snap => {
      setHostels(snap.docs.map(d => ({ id: d.id, ...d.data() } as Hostel)));
    });
  }, []);

  useEffect(() => {
    getDocs(collection(db, 'users')).then(snap => {
      setStats(prev => ({ ...prev, users: snap.size }));
    });
  }, []);

  const approve = async (item: Item) => {
    await updateDoc(doc(db, 'items', item.id), { status: 'active' });
    await createNotification({
      userId: item.userId,
      type: 'post_approved',
      title: 'Your post is now live!',
      body: `Your ${item.type} report for "${item.category}" has been approved and is visible to everyone.`,
      link: `/chat/${item.id}`,
      itemId: item.id,
    });
  };

  const reject = async (item: Item) => {
    await updateDoc(doc(db, 'items', item.id), { status: 'rejected' });
    await createNotification({
      userId: item.userId,
      type: 'post_rejected',
      title: 'Post not approved',
      body: `Your ${item.type} report for "${item.category}" was not approved. Please review our guidelines.`,
      link: '/',
      itemId: item.id,
    });
  };

  const archive = async (id: string) => {
    await updateDoc(doc(db, 'items', id), { status: 'archived' });
  };

  const bulkApprove = async () => {
    const itemsToApprove = items.filter(i => selected.includes(i.id));
    await Promise.all(itemsToApprove.map(item => approve(item)));
    setSelected([]);
  };

  const bulkReject = async () => {
    const itemsToReject = items.filter(i => selected.includes(i.id));
    await Promise.all(itemsToReject.map(item => reject(item)));
    setSelected([]);
  };

  const addHostel = async () => {
    if (!newHostel.name.trim()) return;
    setAddingHostel(true);
    try {
      await addDoc(collection(db, 'hostels'), {
        name: newHostel.name.trim(), gender: newHostel.gender,
        campus: 'BIU Main', createdAt: serverTimestamp(), createdBy: user?.uid,
      });
      setNewHostel({ name: '', gender: 'male' });
    } finally { setAddingHostel(false); }
  };

  const deleteHostel = async (id: string) => {
    if (!confirm('Delete this hostel? Students in it won\'t be affected.')) return;
    await deleteDoc(doc(db, 'hostels', id));
  };

  const pendingItems = items.filter(i => i.status === 'pending');

  const inputStyle = {
    width: '100%', padding: '12px 14px', borderRadius: 12,
    background: theme.inputBg, border: `1.5px solid ${theme.inputBorder}`,
    color: theme.text, fontSize: 14, fontFamily: FONT, outline: 'none', boxSizing: 'border-box' as const,
  };

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <BarChart2 size={14} /> },
    { id: 'posts', label: 'Posts', icon: <ClipboardList size={14} /> },
    { id: 'hostels', label: 'Hostels', icon: <Building2 size={14} /> },
  ];

  return (
    <div style={{ minHeight: '100vh', background: theme.bg, fontFamily: FONT, paddingBottom: 90 }}>
      <AppHeader title="Admin Panel" />

      <div style={{ maxWidth: 480, margin: '0 auto', padding: '14px 16px 0' }}>
        {!isAdmin ? (
          <div style={{ ...glassCard(theme), padding: '60px 24px', textAlign: 'center' }}>
            <ShieldAlert size={42} color={theme.dimtext} style={{ margin: '0 auto 14px' }} />
            <div style={{ color: theme.text, fontSize: 16, fontWeight: 700 }}>Admin access required</div>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', gap: 6, marginBottom: 18 }}>
              {tabs.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)} style={{
                  flex: 1, padding: '9px 4px', borderRadius: 12, cursor: 'pointer',
                  fontFamily: FONT, fontSize: 12, fontWeight: 700,
                  border: `1.5px solid ${tab === t.id ? PINK : theme.cardBorder}`,
                  background: tab === t.id ? `${PINK}18` : theme.card,
                  color: tab === t.id ? PINK : theme.subtext,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
                }}>
                  {t.icon} {t.label}
                </button>
              ))}
            </div>

            {tab === 'overview' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  {[
                    { label: 'Users', value: stats.users, color: CYAN, icon: <Users size={22} color={CYAN} /> },
                    { label: 'Pending', value: stats.pending, color: YELLOW, icon: <Clock size={22} color={YELLOW} /> },
                    { label: 'Active Posts', value: stats.active, color: GREEN, icon: <CheckCircle size={22} color={GREEN} /> },
                    { label: 'Resolved', value: stats.resolved, color: PINK, icon: <Target size={22} color={PINK} /> },
                  ].map(s => (
                    <div key={s.label} style={{ ...glassCard(theme), padding: '18px 14px' }}>
                      <div style={{ marginBottom: 6 }}>{s.icon}</div>
                      <div style={{ color: s.color, fontSize: 28, fontWeight: 900 }}>{s.value}</div>
                      <div style={{ color: theme.dimtext, fontSize: 12, fontWeight: 600 }}>{s.label}</div>
                    </div>
                  ))}
                </div>

                {pendingItems.length > 0 && (
                  <div style={{ ...glassCard(theme), padding: '16px', borderLeft: `3px solid ${YELLOW}` }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: YELLOW, fontWeight: 800, fontSize: 14, marginBottom: 10 }}>
                      <AlertTriangle size={16} /> {pendingItems.length} post{pendingItems.length !== 1 ? 's' : ''} awaiting approval
                    </div>
                    <button onClick={() => setTab('posts')} style={{
                      padding: '8px 16px', borderRadius: 10, border: `1px solid ${YELLOW}44`,
                      background: `${YELLOW}18`, color: YELLOW, fontWeight: 700,
                      fontSize: 12, cursor: 'pointer', fontFamily: FONT,
                    }}>
                      Review Posts →
                    </button>
                  </div>
                )}

                <div style={{ ...glassCard(theme), padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: theme.text, fontWeight: 700, fontSize: 14, marginBottom: 12 }}>
                    <BarChart2 size={16} /> Hostel Breakdown
                  </div>
                  {hostels.map(h => {
                    const count = items.filter(i => i.hostel === h.name && i.status === 'active').length;
                    return (
                      <div key={h.id} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                        <span style={{ fontSize: 13, color: h.gender === 'male' ? CYAN : PINK }}>
                          {h.gender === 'male' ? '♂' : '♀'}
                        </span>
                        <span style={{ color: theme.subtext, fontSize: 13, flex: 1 }}>{h.name}</span>
                        <span style={{ color: PINK, fontWeight: 700, fontSize: 13 }}>{count} active</span>
                      </div>
                    );
                  })}
                  {hostels.length === 0 && (
                    <div style={{ color: theme.dimtext, fontSize: 13 }}>No hostels yet. Add them in the Hostels tab.</div>
                  )}
                </div>
              </div>
            )}

            {tab === 'posts' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {selected.length > 0 && (
                  <div style={{ ...glassCard(theme), padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ color: theme.subtext, fontSize: 13, flex: 1 }}>{selected.length} selected</span>
                    <button onClick={bulkApprove} style={{
                      padding: '7px 12px', borderRadius: 10, border: 'none',
                      background: `${GREEN}22`, color: GREEN, fontWeight: 700,
                      fontSize: 12, cursor: 'pointer', fontFamily: FONT,
                      display: 'flex', alignItems: 'center', gap: 4,
                    }}>
                      <Check size={13} /> Approve All
                    </button>
                    <button onClick={bulkReject} style={{
                      padding: '7px 12px', borderRadius: 10, border: 'none',
                      background: `${PINK}22`, color: PINK, fontWeight: 700,
                      fontSize: 12, cursor: 'pointer', fontFamily: FONT,
                      display: 'flex', alignItems: 'center', gap: 4,
                    }}>
                      <X size={13} /> Reject All
                    </button>
                  </div>
                )}

                {items.filter(i => ['pending', 'active', 'rejected'].includes(i.status)).map(item => (
                  <div key={item.id} style={{
                    ...glassCard(theme), padding: '14px',
                    borderLeft: `3px solid ${item.status === 'pending' ? YELLOW : item.status === 'active' ? GREEN : PINK}`,
                    opacity: item.status === 'rejected' ? 0.58 : 1,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <input type="checkbox"
                        checked={selected.includes(item.id)}
                        onChange={e => setSelected(prev =>
                          e.target.checked ? [...prev, item.id] : prev.filter(id => id !== item.id)
                        )}
                        style={{ marginTop: 3, accentColor: PINK }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', gap: 5, marginBottom: 5, flexWrap: 'wrap' }}>
                          <span style={{
                            fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 6,
                            background: item.type === 'lost' ? `rgba(255,77,109,0.16)` : `rgba(0,245,255,0.16)`,
                            color: item.type === 'lost' ? PINK : CYAN,
                            textTransform: 'uppercase', letterSpacing: 0.5,
                            display: 'flex', alignItems: 'center', gap: 3,
                          }}>
                            {item.type === 'lost' ? <Frown size={9} /> : <Target size={9} />} {item.type}
                          </span>
                          <span style={{ color: theme.dimtext, fontSize: 11 }}>{item.category}</span>
                          <span style={{
                            fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 6,
                            background: item.status === 'pending' ? `${YELLOW}22` : item.status === 'active' ? `${GREEN}22` : `${PINK}22`,
                            color: item.status === 'pending' ? YELLOW : item.status === 'active' ? GREEN : PINK,
                          }}>
                            {item.status.toUpperCase()}
                          </span>
                        </div>
                        <div style={{ color: theme.text, fontSize: 13, fontWeight: 600 }}>{item.description}</div>
                        <div style={{ color: theme.dimtext, fontSize: 11, marginTop: 3 }}>
                          {item.hostel} · {item.userName}
                        </div>
                        {item.status === 'pending' && (
                          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                            <button onClick={() => approve(item)} style={{
                              padding: '6px 12px', borderRadius: 10, border: 'none',
                              background: `${GREEN}22`, color: GREEN, fontWeight: 700,
                              fontSize: 12, cursor: 'pointer', fontFamily: FONT,
                              display: 'flex', alignItems: 'center', gap: 4,
                            }}>
                              <Check size={13} /> Approve
                            </button>
                            <button onClick={() => reject(item)} style={{
                              padding: '6px 12px', borderRadius: 10, border: 'none',
                              background: `${PINK}22`, color: PINK, fontWeight: 700,
                              fontSize: 12, cursor: 'pointer', fontFamily: FONT,
                              display: 'flex', alignItems: 'center', gap: 4,
                            }}>
                              <X size={13} /> Reject
                            </button>
                            <button onClick={() => archive(item.id)} style={{
                              padding: '6px 12px', borderRadius: 10, border: 'none',
                              background: theme.card, color: theme.subtext, fontWeight: 700,
                              fontSize: 12, cursor: 'pointer', fontFamily: FONT,
                              display: 'flex', alignItems: 'center', gap: 4,
                            }}>
                              <Archive size={13} /> Archive
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {items.length === 0 && (
                  <div style={{ ...glassCard(theme), padding: '40px', textAlign: 'center' }}>
                    <ClipboardList size={36} color={theme.dimtext} style={{ margin: '0 auto 10px' }} />
                    <div style={{ color: theme.subtext }}>No posts yet.</div>
                  </div>
                )}
              </div>
            )}

            {tab === 'hostels' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ ...glassCard(theme), padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: theme.text, fontWeight: 800, fontSize: 15, marginBottom: 14 }}>
                    <Plus size={16} color={PINK} /> Add New Hostel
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
                          {g === 'male' ? '♂ Boys' : '♀ Girls'}
                        </button>
                      ))}
                    </div>
                    <button onClick={addHostel} disabled={!newHostel.name.trim() || addingHostel} style={{
                      padding: '12px', borderRadius: 12, border: 'none',
                      background: newHostel.name.trim() ? `linear-gradient(135deg, ${PINK}, #e0304a)` : theme.card,
                      color: 'white', fontWeight: 800, fontSize: 14,
                      cursor: newHostel.name.trim() ? 'pointer' : 'not-allowed', fontFamily: FONT,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                    }}>
                      <Plus size={16} /> {addingHostel ? 'Adding...' : 'Add Hostel'}
                    </button>
                  </div>
                </div>

                <div style={{ color: theme.subtext, fontSize: 11, fontWeight: 700, letterSpacing: 0.8 }}>
                  EXISTING HOSTELS ({hostels.length})
                </div>

                {hostels.map(h => (
                  <div key={h.id} style={{ ...glassCard(theme), padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Building2 size={20} color={h.gender === 'male' ? CYAN : PINK} />
                    <div style={{ flex: 1 }}>
                      <div style={{ color: theme.text, fontWeight: 700, fontSize: 14 }}>{h.name}</div>
                      <div style={{ color: theme.dimtext, fontSize: 11 }}>
                        {h.gender === 'male' ? 'Boys' : 'Girls'} Hostel
                      </div>
                    </div>
                    <button onClick={() => deleteHostel(h.id)} style={{
                      padding: '6px 8px', borderRadius: 8, border: `1px solid ${PINK}33`,
                      background: 'none', color: PINK, cursor: 'pointer',
                      display: 'flex', alignItems: 'center',
                    }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}

                {hostels.length === 0 && (
                  <div style={{ ...glassCard(theme), padding: '30px', textAlign: 'center' }}>
                    <Building2 size={32} color={theme.dimtext} style={{ margin: '0 auto 10px' }} />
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
