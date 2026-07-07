import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { doc, updateDoc, collection, getDocs, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, FONT, glassCard } from '../components/shared';
import { User, Hash, Building2, DoorOpen, ArrowLeft, ArrowRight, CheckCircle, GraduationCap, MessageCircle } from 'lucide-react';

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

const LEVELS = ['100 Level', '200 Level', '300 Level', '400 Level'];

const labelStyle = {
  display: 'block' as const, color: '#888', fontSize: 11,
  fontWeight: 700, marginBottom: 7, letterSpacing: 0.6, textTransform: 'uppercase' as const,
};

function InputRow({
  icon, label, children,
}: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <div style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
          color: '#888', display: 'flex', pointerEvents: 'none',
        }}>
          {icon}
        </div>
        {children}
      </div>
    </div>
  );
}

export default function OnboardingPage() {
  const { user, profile, refreshProfile } = useAuth();
  const { theme } = useTheme();
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [hostels, setHostels] = useState<Hostel[]>([]);
  const [saving, setSaving] = useState(false);
  const [showPaymentNotice, setShowPaymentNotice] = useState(false);
  const [form, setForm] = useState({
    name: profile?.name || user?.displayName || '',
    matric: profile?.matric || '',
    gender: (profile?.gender || 'male') as 'male' | 'female',
    hostel: profile?.hostel || '',
    room: profile?.room || '',
    level: profile?.level || '',
  });

  useEffect(() => {
    if (profile?.onboarded) {
      if (profile?.planSelected) nav('/');
      else nav('/plan');
    }
  }, [profile, nav]);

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
        level: form.level,
        onboarded: true, updatedAt: serverTimestamp(),
      });
      const chatId = form.gender === 'male' ? 'boys_general' : 'girls_general';
      await setDoc(doc(db, 'groupChatMembers', chatId, 'members', user.uid), {
        uid: user.uid, name: form.name.trim(), joinedAt: serverTimestamp(),
      });
      await refreshProfile();
      if (form.level === '100 Level') {
        setShowPaymentNotice(true);
      } else {
        nav('/plan');
      }
    } catch (e) { console.error(e); }
    finally { setSaving(false); }
  };

  const inputStyle = {
    width: '100%', padding: '13px 16px 13px 44px', borderRadius: 14,
    background: theme.inputBg, border: `1.5px solid ${theme.inputBorder}`,
    color: theme.text, fontSize: 14, fontFamily: FONT,
    outline: 'none', boxSizing: 'border-box' as const,
  };

  if (showPaymentNotice) {
    return (
      <div style={{
        minHeight: '100vh', background: theme.bg, fontFamily: FONT,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: '24px 20px',
      }}>
        <div style={{ maxWidth: 440, width: '100%' }}>
          <div style={{ ...glassCard(theme), padding: '32px 24px', textAlign: 'center' }}>
            <div style={{
              width: 64, height: 64, borderRadius: 20, margin: '0 auto 16px',
              background: 'linear-gradient(135deg, #f39c12, #e67e22)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 6px 24px rgba(243,156,18,0.35)',
            }}>
              <MessageCircle size={30} color="white" />
            </div>

            <h2 style={{ color: theme.text, fontSize: 22, fontWeight: 900, margin: '0 0 10px' }}>
              100 Level Activation
            </h2>
            <p style={{ color: theme.subtext, fontSize: 13, margin: '0 0 20px', lineHeight: 1.6 }}>
              As a 100 Level student, a one-time activation fee of{' '}
              <span style={{ color: '#f39c12', fontWeight: 800 }}>₦3,000</span> is required to activate your account.
            </p>

            <div style={{
              background: theme.inputBg, border: `1.5px solid ${theme.inputBorder}`,
              borderRadius: 14, padding: '18px 16px', marginBottom: 20, textAlign: 'left',
            }}>
              <div style={{ color: theme.subtext, fontSize: 11, fontWeight: 700, letterSpacing: 0.6, marginBottom: 10, textTransform: 'uppercase' }}>
                Payment Details
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { label: 'Amount', value: '₦3,000' },
                  { label: 'Bank', value: 'Moniepoint' },
                  { label: 'Account Name', value: 'Paul Adamu' },
                  { label: 'Account Number', value: '7041795388' },
                ].map(row => (
                  <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: theme.dimtext, fontSize: 12 }}>{row.label}</span>
                    <span style={{ color: theme.text, fontSize: 13, fontWeight: 700 }}>{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              background: 'rgba(37,211,102,0.1)', border: '1.5px solid rgba(37,211,102,0.3)',
              borderRadius: 14, padding: '14px 16px', marginBottom: 24,
            }}>
              <p style={{ color: '#25D366', fontSize: 13, fontWeight: 700, margin: '0 0 4px' }}>
                After Payment
              </p>
              <p style={{ color: theme.subtext, fontSize: 12, margin: 0, lineHeight: 1.5 }}>
                Send your payment receipt to{' '}
                <span style={{ color: '#25D366', fontWeight: 800 }}>07041795388</span>{' '}
                on WhatsApp to activate your account.
              </p>
            </div>

            <a
              href="https://wa.me/2347041795388"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                width: '100%', padding: '14px', borderRadius: 14,
                background: 'linear-gradient(135deg, #25D366, #128C7E)',
                border: 'none', color: 'white', fontWeight: 800, fontSize: 15,
                cursor: 'pointer', fontFamily: FONT, textDecoration: 'none',
                boxShadow: '0 4px 20px rgba(37,211,102,0.35)',
                marginBottom: 12,
              }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Send Receipt on WhatsApp
            </a>

            <button onClick={() => nav('/plan')} style={{
              width: '100%', padding: '12px', borderRadius: 14, cursor: 'pointer',
              background: 'none', border: `1.5px solid ${theme.cardBorder}`,
              color: theme.subtext, fontWeight: 700, fontSize: 14, fontFamily: FONT,
            }}>
              I'll do this later
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh', background: theme.bg, fontFamily: FONT,
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'flex-start', padding: '40px 20px 40px',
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
            Just a few details so coursemates can trust you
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
                <input
                  style={inputStyle}
                  placeholder="e.g. Chiamaka Obi"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                />
              </InputRow>

              <InputRow icon={<Hash size={16} />} label="Matric Number">
                <input
                  style={inputStyle}
                  placeholder="e.g. BIU/2021/CS/001"
                  value={form.matric}
                  onChange={e => setForm(f => ({ ...f, matric: e.target.value }))}
                />
              </InputRow>

              <div>
                <label style={{ ...labelStyle, color: theme.subtext }}>Level</label>
                <div style={{ position: 'relative' }}>
                  <GraduationCap size={16} color={theme.dimtext} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <select
                    style={{ ...inputStyle, appearance: 'none' } as any}
                    value={form.level}
                    onChange={e => setForm(f => ({ ...f, level: e.target.value }))}
                  >
                    <option value="">Select your level...</option>
                    {LEVELS.map(l => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ ...labelStyle, color: theme.subtext }}>Gender</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  {(['male', 'female'] as const).map(g => (
                    <button key={g} onClick={() => setForm(f => ({ ...f, gender: g, hostel: '' }))} style={{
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
                disabled={!form.name.trim() || !form.matric.trim() || !form.level}
                style={{
                  width: '100%', padding: '14px', borderRadius: 14, cursor: 'pointer',
                  background: (!form.name.trim() || !form.matric.trim() || !form.level) ? theme.card : `linear-gradient(135deg, ${PINK}, #e0304a)`,
                  border: 'none', color: 'white', fontWeight: 800, fontSize: 15, fontFamily: FONT,
                  boxShadow: (!form.name.trim() || !form.matric.trim() || !form.level) ? 'none' : '0 4px 20px rgba(255,77,109,0.35)',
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
                <label style={{ ...labelStyle, color: theme.subtext }}>Your Hostel</label>
                <div style={{ position: 'relative' }}>
                  <Building2 size={16} color={theme.dimtext} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <select
                    style={{ ...inputStyle, appearance: 'none' } as any}
                    value={form.hostel}
                    onChange={e => setForm(f => ({ ...f, hostel: e.target.value }))}>
                    <option value="">Select your hostel...</option>
                    {filteredHostels.map(h => (
                      <option key={h.id} value={h.name}>{h.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <InputRow icon={<DoorOpen size={16} />} label="Room Number">
                <input
                  style={inputStyle}
                  placeholder="e.g. A-204"
                  value={form.room}
                  onChange={e => setForm(f => ({ ...f, room: e.target.value }))}
                />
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
