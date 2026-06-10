import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { doc, updateDoc, collection, getDocs, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, FONT, glassCard } from '../components/shared';
import { User, Hash, Building2, DoorOpen, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';

interface Hostel { id: string; name: string; gender: string; }

const BIU_HOSTELS: Hostel[] = [
  { id: 'peace', name: 'Peace Hostel', gender: 'male' },
  { id: 'champions', name: 'Champions Hostel', gender: 'male' },
  { id: 'grace', name: 'Grace Hostel', gender: 'male' },
  { id: 'love', name: 'Love Hostel', gender: 'male' },
  { id: 'splendor', name: 'Splendor Hostel', gender: 'male' },
  { id: 'above_only', name: 'Above Only Hostel', gender: 'male' },
  { id: 'balm', name: 'Balm of Gilead', gender: 'male' },
  { id: 'favour', name: 'Favour Hostel', gender: 'female' },
  { id: 'purpose', name: 'Purpose Hostel', gender: 'female' },
  { id: 'destiny', name: 'Destiny Hostel', gender: 'female' },
];

export default function OnboardingPage() {
  const { user, profile, refreshProfile } = useAuth();
  const { theme } = useTheme();
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [hostels, setHostels] = useState<Hostel[]>([]);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: profile?.name || user?.displayName || '',
    matric: profile?.matric || '',
    gender: 'male' as 'male' | 'female',
    hostel: '',
    room: '',
  });

  useEffect(() => {
    getDocs(collection(db, 'hostels')).then(snap => {
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() } as Hostel));
      setHostels(list.length ? list : BIU_HOSTELS);
    });
  }, []);

  const filteredHostels = hostels.filter(h => h.gender === form.gender);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        name: form.name.trim(), matric: form.matric.trim(),
        gender: form.gender, hostel: form.hostel, room: form.room.trim(),
        onboarded: true, updatedAt: serverTimestamp(),
      });
      const chatId = form.gender === 'male' ? 'boys_general' : 'girls_general';
      await setDoc(doc(db, 'groupChatMembers', chatId, 'members', user.uid), {
        uid: user.uid, name: form.name.trim(), joinedAt: serverTimestamp(),
      });
      await refreshProfile();
      nav('/plan');
    } catch (e) { console.error(e); }
    finally { setSaving(false); }
  };

  const inputStyle = {
    width: '100%', padding: '13px 16px 13px 44px', borderRadius: 14,
    background: theme.inputBg, border: `1.5px solid ${theme.inputBorder}`,
    color: theme.text, fontSize: 14, fontFamily: FONT,
    outline: 'none', boxSizing: 'border-box' as const,
  };

  const labelStyle = {
    display: 'block' as const, color: theme.subtext, fontSize: 11,
    fontWeight: 700, marginBottom: 7, letterSpacing: 0.6, textTransform: 'uppercase' as const,
  };

  const InputRow = ({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) => (
    <div>
      <label style={labelStyle}>{label}</label>
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: theme.dimtext, display: 'flex', pointerEvents: 'none' }}>
          {icon}
        </div>
        {children}
      </div>
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh', background: theme.bg, fontFamily: FONT,
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '24px 20px',
    }}>
      <div style={{ maxWidth: 440, width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            width: 60, height: 60, borderRadius: 20, margin: '0 auto 14px',
            background: `linear-gradient(135deg, ${PINK}, #c0392b)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 6px 24px rgba(255,77,109,0.35)`,
          }}>
            <User size={28} color="white" />
          </div>
          <h2 style={{ color: theme.text, fontSize: 24, fontWeight: 900, margin: '0 0 6px', letterSpacing: -0.5 }}>
            Set Up Your Profile
          </h2>
          <p style={{ color: theme.subtext, fontSize: 13, margin: 0 }}>
            Just a few details so classmates can trust you
          </p>
        </div>

        <div style={{ display: 'flex', gap: 6, marginBottom: 22 }}>
          {[1, 2].map(s => (
            <div key={s} style={{
              flex: 1, height: 4, borderRadius: 2,
              background: step >= s ? PINK : theme.card,
              transition: 'background 0.3s',
            }} />
          ))}
        </div>

        <div style={{ ...glassCard(theme), padding: '26px 22px' }}>
          {step === 1 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <h3 style={{ color: theme.text, margin: '0 0 2px', fontSize: 17, fontWeight: 800 }}>Personal Info</h3>

              <InputRow icon={<User size={16} />} label="Full Name">
                <input style={inputStyle} placeholder="e.g. Chiamaka Obi"
                  value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} />
              </InputRow>

              <InputRow icon={<Hash size={16} />} label="Matric Number">
                <input style={inputStyle} placeholder="e.g. BIU/2021/CS/001"
                  value={form.matric} onChange={e => setForm(f => ({...f, matric: e.target.value}))} />
              </InputRow>

              <div>
                <label style={labelStyle}>Gender</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  {(['male', 'female'] as const).map(g => (
                    <button key={g} onClick={() => setForm(f => ({...f, gender: g, hostel: ''}))} style={{
                      flex: 1, padding: '12px 0', borderRadius: 14, cursor: 'pointer',
                      border: `2px solid ${form.gender === g ? PINK : theme.cardBorder}`,
                      background: form.gender === g ? `rgba(255,77,109,0.12)` : theme.card,
                      color: form.gender === g ? PINK : theme.subtext,
                      fontWeight: 700, fontSize: 14, fontFamily: FONT, transition: 'all 0.2s',
                    }}>
                      {g === 'male' ? '♂ Male' : '♀ Female'}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!form.name.trim() || !form.matric.trim()}
                style={{
                  width: '100%', padding: '14px', borderRadius: 14, cursor: 'pointer',
                  background: (!form.name.trim() || !form.matric.trim()) ? theme.card : `linear-gradient(135deg, ${PINK}, #e0304a)`,
                  border: 'none', color: 'white', fontWeight: 800, fontSize: 15, fontFamily: FONT,
                  boxShadow: (!form.name.trim() || !form.matric.trim()) ? 'none' : '0 4px 20px rgba(255,77,109,0.35)',
                  transition: 'all 0.2s', marginTop: 4,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                }}>
                Next <ArrowRight size={17} />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <h3 style={{ color: theme.text, margin: '0 0 2px', fontSize: 17, fontWeight: 800 }}>Hostel Info</h3>

              <div>
                <label style={labelStyle}>Your Hostel</label>
                <div style={{ position: 'relative' }}>
                  <Building2 size={16} color={theme.dimtext} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <select style={{ ...inputStyle, appearance: 'none' } as any}
                    value={form.hostel} onChange={e => setForm(f => ({...f, hostel: e.target.value}))}>
                    <option value="">Select your hostel...</option>
                    {filteredHostels.map(h => (
                      <option key={h.id} value={h.name}>{h.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <InputRow icon={<DoorOpen size={16} />} label="Room Number">
                <input style={inputStyle} placeholder="e.g. A-204"
                  value={form.room} onChange={e => setForm(f => ({...f, room: e.target.value}))} />
              </InputRow>

              <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                <button onClick={() => setStep(1)} style={{
                  padding: '13px 18px', borderRadius: 14, cursor: 'pointer',
                  background: theme.card, border: `1px solid ${theme.cardBorder}`,
                  color: theme.subtext, fontFamily: FONT,
                  display: 'flex', alignItems: 'center', gap: 6,
                }}>
                  <ArrowLeft size={16} />
                </button>
                <button onClick={handleSave} disabled={!form.hostel || !form.room.trim() || saving} style={{
                  flex: 1, padding: '13px', borderRadius: 14, cursor: 'pointer',
                  background: (!form.hostel || !form.room.trim() || saving) ? theme.card : `linear-gradient(135deg, ${PINK}, #e0304a)`,
                  border: 'none', color: 'white', fontWeight: 800, fontSize: 15, fontFamily: FONT,
                  boxShadow: (!form.hostel || !form.room.trim()) ? 'none' : '0 4px 20px rgba(255,77,109,0.35)',
                  transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                }}>
                  <CheckCircle size={17} /> {saving ? 'Saving...' : 'Finish Setup'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
