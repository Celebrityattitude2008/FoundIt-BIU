import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { doc, updateDoc, collection, getDocs, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, FONT, glassCard } from '../components/shared';

interface Hostel { id: string; name: string; gender: string; }

export default function OnboardingPage() {
  const { user, profile, refreshProfile } = useAuth();
  const { theme, isDark } = useTheme();
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [hostels, setHostels] = useState<Hostel[]>([]);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: profile?.name || user?.displayName || '',
    matric: '',
    gender: 'male' as 'male' | 'female',
    hostel: '',
    room: '',
  });

  useEffect(() => {
    getDocs(collection(db, 'hostels')).then(snap => {
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() } as Hostel));
      setHostels(list.length ? list : [
        { id: 'aurora', name: 'Aurora Hall', gender: 'female' },
        { id: 'genesis', name: 'Genesis Hall', gender: 'male' },
        { id: 'zion', name: 'Zion Hall', gender: 'male' },
        { id: 'bethel', name: 'Bethel Hall', gender: 'female' },
      ]);
    });
  }, []);

  const filteredHostels = hostels.filter(h => h.gender === form.gender);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        name: form.name,
        matric: form.matric,
        gender: form.gender,
        hostel: form.hostel,
        room: form.room,
        onboarded: true,
        updatedAt: serverTimestamp(),
      });
      const chatId = form.gender === 'male' ? 'boys_general' : 'girls_general';
      await setDoc(doc(db, 'groupChatMembers', chatId, 'members', user.uid), {
        uid: user.uid, name: form.name, joinedAt: serverTimestamp(),
      });
      await refreshProfile();
      nav('/plan');
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = {
    width: '100%', padding: '14px 16px', borderRadius: 14,
    background: theme.inputBg, border: `1.5px solid ${theme.inputBorder}`,
    color: theme.text, fontSize: 15, fontFamily: FONT,
    outline: 'none', boxSizing: 'border-box' as const,
    transition: 'border-color 0.2s',
  };

  const labelStyle = {
    display: 'block' as const, color: theme.subtext,
    fontSize: 12, fontWeight: 700, marginBottom: 6,
    letterSpacing: 0.5, textTransform: 'uppercase' as const,
  };

  return (
    <div style={{
      minHeight: '100vh', background: theme.bg, fontFamily: FONT,
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '24px 20px',
    }}>
      <div style={{ maxWidth: 440, width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <span style={{ fontSize: 40 }}>👋</span>
          <h2 style={{ color: theme.text, fontSize: 26, fontWeight: 900, margin: '12px 0 6px', letterSpacing: -0.5 }}>
            Set Up Your Profile
          </h2>
          <p style={{ color: theme.subtext, fontSize: 14, margin: 0 }}>
            Just a few details so classmates can trust you
          </p>
        </div>

        <div style={{ display: 'flex', gap: 6, marginBottom: 24 }}>
          {[1,2].map(s => (
            <div key={s} style={{
              flex: 1, height: 4, borderRadius: 2,
              background: step >= s ? PINK : theme.card,
              transition: 'background 0.3s',
            }} />
          ))}
        </div>

        <div style={{ ...glassCard(theme), padding: '28px 24px' }}>
          {step === 1 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h3 style={{ color: theme.text, margin: '0 0 4px', fontSize: 18, fontWeight: 800 }}>
                Personal Info
              </h3>

              <div>
                <label style={labelStyle}>Full Name</label>
                <input style={inputStyle} placeholder="e.g. Chiamaka Obi"
                  value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} />
              </div>

              <div>
                <label style={labelStyle}>Matric Number</label>
                <input style={inputStyle} placeholder="e.g. BIU/2021/CS/001"
                  value={form.matric} onChange={e => setForm(f => ({...f, matric: e.target.value}))} />
              </div>

              <div>
                <label style={labelStyle}>Gender</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  {(['male', 'female'] as const).map(g => (
                    <button key={g} onClick={() => setForm(f => ({...f, gender: g, hostel: ''}))} style={{
                      flex: 1, padding: '12px 0', borderRadius: 14, cursor: 'pointer',
                      border: `2px solid ${form.gender === g ? PINK : theme.cardBorder}`,
                      background: form.gender === g ? `rgba(255,77,109,0.12)` : theme.inputBg,
                      color: form.gender === g ? PINK : theme.subtext,
                      fontWeight: 700, fontSize: 14, fontFamily: FONT,
                      transition: 'all 0.2s',
                    }}>
                      {g === 'male' ? '👦 Male' : '👧 Female'}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!form.name || !form.matric}
                style={{
                  width: '100%', padding: '15px', borderRadius: 16, cursor: 'pointer',
                  background: (!form.name || !form.matric) ? theme.card : `linear-gradient(135deg, ${PINK}, #e0304a)`,
                  border: 'none', color: 'white', fontWeight: 800, fontSize: 15, fontFamily: FONT,
                  boxShadow: (!form.name || !form.matric) ? 'none' : '0 4px 20px rgba(255,77,109,0.35)',
                  transition: 'all 0.2s', marginTop: 6,
                }}>
                Next →
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h3 style={{ color: theme.text, margin: '0 0 4px', fontSize: 18, fontWeight: 800 }}>
                Hostel Info
              </h3>

              <div>
                <label style={labelStyle}>Your Hostel</label>
                <select style={{ ...inputStyle, appearance: 'none' }}
                  value={form.hostel} onChange={e => setForm(f => ({...f, hostel: e.target.value}))}>
                  <option value="">Select hostel...</option>
                  {filteredHostels.map(h => (
                    <option key={h.id} value={h.name}>{h.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Room Number</label>
                <input style={inputStyle} placeholder="e.g. A-204"
                  value={form.room} onChange={e => setForm(f => ({...f, room: e.target.value}))} />
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                <button onClick={() => setStep(1)} style={{
                  padding: '14px 20px', borderRadius: 14, cursor: 'pointer',
                  background: theme.card, border: `1px solid ${theme.cardBorder}`,
                  color: theme.subtext, fontWeight: 700, fontSize: 14, fontFamily: FONT,
                }}>
                  ← Back
                </button>
                <button onClick={handleSave} disabled={!form.hostel || !form.room || saving} style={{
                  flex: 1, padding: '14px', borderRadius: 14, cursor: 'pointer',
                  background: (!form.hostel || !form.room || saving) ? theme.card : `linear-gradient(135deg, ${PINK}, #e0304a)`,
                  border: 'none', color: 'white', fontWeight: 800, fontSize: 15, fontFamily: FONT,
                  boxShadow: (!form.hostel || !form.room) ? 'none' : '0 4px 20px rgba(255,77,109,0.35)',
                  transition: 'all 0.2s',
                }}>
                  {saving ? 'Saving...' : 'Finish Setup 🎉'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
