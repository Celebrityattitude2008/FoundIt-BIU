import { useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, GREEN, YELLOW, FONT, glassCard } from '../components/shared';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';
import {
  Trophy, Star, BadgeCheck, Sprout, LogOut, ChevronRight,
  Moon, Sun, MessageCircle, ShieldCheck, ClipboardList, CheckCircle,
  Home, Building2, GraduationCap, X, Save,
} from 'lucide-react';

const LEVELS = ['100 Level', '200 Level', '300 Level', '400 Level'];

export default function ProfilePage() {
  const { user, profile, logout, isAdmin, refreshProfile } = useAuth();
  const { theme, isDark, toggleTheme } = useTheme();
  const nav = useNavigate();
  const [stats, setStats] = useState({ posted: 0, resolved: 0 });
  const [editingLevel, setEditingLevel] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState((profile as any)?.level || '');
  const [savingLevel, setSavingLevel] = useState(false);

  useEffect(() => {
    if (!user) return;
    Promise.all([
      getDocs(query(collection(db, 'items'), where('userId', '==', user.uid))),
      getDocs(query(collection(db, 'items'), where('userId', '==', user.uid), where('status', '==', 'resolved'))),
    ]).then(([all, resolved]) => {
      setStats({ posted: all.size, resolved: resolved.size });
    });
  }, [user]);

  useEffect(() => {
    setSelectedLevel((profile as any)?.level || '');
  }, [profile]);

  const handleLogout = async () => {
    await logout();
    nav('/auth');
  };

  const handleSaveLevel = async () => {
    if (!user || !selectedLevel) return;
    setSavingLevel(true);
    try {
      await updateDoc(doc(db, 'users', user.uid), { level: selectedLevel });
      await refreshProfile();
      setEditingLevel(false);
    } catch (e) { console.error(e); }
    finally { setSavingLevel(false); }
  };

  const reputationBadge = () => {
    const r = profile?.reputation || 0;
    if (r >= 20) return { label: 'Guardian', icon: <Trophy size={13} />, color: YELLOW };
    if (r >= 10) return { label: 'Trusted', icon: <Star size={13} />, color: CYAN };
    if (r >= 5) return { label: 'Verified', icon: <BadgeCheck size={13} />, color: GREEN };
    return { label: 'New Member', icon: <Sprout size={13} />, color: theme.subtext };
  };

  const badge = reputationBadge();
  const chatPath = `/group-chat/${profile?.gender === 'male' ? 'boys' : 'girls'}`;
  const currentLevel = (profile as any)?.level || '';

  const menuItems = [
    { icon: <ClipboardList size={18} />, label: 'My Reports', desc: `${stats.posted} total posts`, action: () => nav('/feed') },
    { icon: <CheckCircle size={18} />, label: 'Items Returned', desc: `${stats.resolved} resolved`, action: () => {} },
    { icon: isDark ? <Sun size={18} /> : <Moon size={18} />, label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode', desc: 'Toggle theme', action: toggleTheme },
    { icon: <MessageCircle size={18} />, label: 'Group Chat', desc: 'Your hostel group', action: () => nav(chatPath) },
    ...(isAdmin ? [{ icon: <ShieldCheck size={18} />, label: 'Admin Panel', desc: 'Manage the app', action: () => nav('/admin') }] : []),
  ];

  return (
    <div style={{ minHeight: '100vh', background: theme.bg, fontFamily: FONT, paddingBottom: 90 }}>
      <AppHeader title="Profile" />

      <div style={{ maxWidth: 480, margin: '0 auto', padding: '22px 16px' }}>
        <div style={{ ...glassCard(theme), padding: '28px 24px', marginBottom: 14, textAlign: 'center' }}>
          <div style={{
            width: 76, height: 76, borderRadius: 24, margin: '0 auto 14px',
            background: `linear-gradient(135deg, ${PINK}, #c0392b)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, fontWeight: 900, color: 'white',
            boxShadow: `0 6px 24px rgba(255,77,109,0.35)`,
            overflow: 'hidden',
          }}>
            {profile?.photoURL
              ? <img src={profile.photoURL} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : (profile?.name?.[0]?.toUpperCase() || '?')}
          </div>

          <h2 style={{ color: theme.text, fontSize: 21, fontWeight: 900, margin: '0 0 4px' }}>
            {profile?.name || 'Student'}
          </h2>
          <div style={{ color: theme.subtext, fontSize: 12, marginBottom: 12 }}>
            {profile?.matric} · {profile?.email}
          </div>

          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '5px 14px', borderRadius: 20,
            background: `${badge.color}18`, border: `1px solid ${badge.color}44`,
          }}>
            <span style={{ color: badge.color }}>{badge.icon}</span>
            <span style={{ color: badge.color, fontSize: 12, fontWeight: 700 }}>{badge.label}</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 14 }}>
          {[
            { label: 'Hostel', value: profile?.hostel || '—', color: PINK, icon: <Building2 size={14} color={PINK} /> },
            { label: 'Room', value: profile?.room || '—', color: CYAN, icon: <Home size={14} color={CYAN} /> },
            { label: 'Plan', value: profile?.plan === 'pro' ? 'Pro' : 'Free', color: GREEN, icon: <BadgeCheck size={14} color={GREEN} /> },
          ].map(s => (
            <div key={s.label} style={{ ...glassCard(theme), padding: '14px 10px', textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 4 }}>{s.icon}</div>
              <div style={{ color: s.color, fontSize: 13, fontWeight: 800, marginBottom: 1 }}>{s.value}</div>
              <div style={{ color: theme.dimtext, fontSize: 10, fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Level Card */}
        <div style={{ ...glassCard(theme), padding: '16px 18px', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: `${YELLOW}18`, border: `1px solid ${YELLOW}33`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <GraduationCap size={18} color={YELLOW} />
              </div>
              <div>
                <div style={{ color: theme.dimtext, fontSize: 10, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase' }}>Academic Level</div>
                <div style={{ color: theme.text, fontSize: 14, fontWeight: 800 }}>
                  {currentLevel || 'Not set'}
                </div>
              </div>
            </div>
            {!editingLevel ? (
              <button onClick={() => setEditingLevel(true)} style={{
                padding: '6px 14px', borderRadius: 10, cursor: 'pointer',
                background: `${YELLOW}15`, border: `1px solid ${YELLOW}33`,
                color: YELLOW, fontSize: 12, fontWeight: 700, fontFamily: FONT,
              }}>
                Edit
              </button>
            ) : (
              <button onClick={() => { setEditingLevel(false); setSelectedLevel(currentLevel); }} style={{
                padding: '6px 10px', borderRadius: 10, cursor: 'pointer',
                background: theme.card, border: `1px solid ${theme.cardBorder}`,
                color: theme.subtext, display: 'flex', fontFamily: FONT,
              }}>
                <X size={15} />
              </button>
            )}
          </div>

          {editingLevel && (
            <div style={{ marginTop: 14 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
                {LEVELS.map(l => (
                  <button key={l} onClick={() => setSelectedLevel(l)} style={{
                    padding: '10px 0', borderRadius: 10, cursor: 'pointer',
                    border: `2px solid ${selectedLevel === l ? YELLOW : theme.cardBorder}`,
                    background: selectedLevel === l ? `${YELLOW}15` : theme.card,
                    color: selectedLevel === l ? YELLOW : theme.subtext,
                    fontWeight: 700, fontSize: 13, fontFamily: FONT, transition: 'all 0.2s',
                  }}>
                    {l}
                  </button>
                ))}
              </div>
              <button
                onClick={handleSaveLevel}
                disabled={!selectedLevel || savingLevel}
                style={{
                  width: '100%', padding: '11px', borderRadius: 12, cursor: 'pointer',
                  background: (!selectedLevel || savingLevel) ? theme.card : `linear-gradient(135deg, ${YELLOW}, #e67e22)`,
                  border: 'none', color: 'white', fontWeight: 800, fontSize: 13, fontFamily: FONT,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                  transition: 'all 0.2s',
                }}>
                <Save size={15} /> {savingLevel ? 'Saving...' : 'Save Level'}
              </button>
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          {[
            { label: 'Posts Made', value: stats.posted, color: PINK, icon: <ClipboardList size={20} color={PINK} /> },
            { label: 'Items Returned', value: stats.resolved, color: GREEN, icon: <CheckCircle size={20} color={GREEN} /> },
          ].map(s => (
            <div key={s.label} style={{ ...glassCard(theme), padding: '16px', textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6 }}>{s.icon}</div>
              <div style={{ color: s.color, fontSize: 26, fontWeight: 900 }}>{s.value}</div>
              <div style={{ color: theme.dimtext, fontSize: 11, fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ ...glassCard(theme), padding: '6px 0', marginBottom: 14 }}>
          {menuItems.map((item, i) => (
            <button key={item.label} onClick={item.action} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '13px 18px', background: 'none', border: 'none',
              cursor: 'pointer', fontFamily: FONT, width: '100%', textAlign: 'left',
              borderBottom: i < menuItems.length - 1 ? `1px solid ${theme.divider}` : 'none',
            }}>
              <span style={{ color: theme.subtext, display: 'flex' }}>{item.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ color: theme.text, fontSize: 14, fontWeight: 600 }}>{item.label}</div>
                <div style={{ color: theme.dimtext, fontSize: 11 }}>{item.desc}</div>
              </div>
              <ChevronRight size={16} color={theme.dimtext} />
            </button>
          ))}
        </div>

        <button onClick={handleLogout} style={{
          width: '100%', padding: '14px', borderRadius: 16, cursor: 'pointer',
          background: 'rgba(255,77,109,0.08)', border: `1.5px solid ${PINK}33`,
          color: PINK, fontWeight: 800, fontSize: 14, fontFamily: FONT,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          <LogOut size={17} /> Sign Out
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
