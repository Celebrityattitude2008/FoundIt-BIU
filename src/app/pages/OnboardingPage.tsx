import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { doc, updateDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, FONT, glassCard } from '../components/shared';
import {
  User, Hash, Building2, DoorOpen, ArrowLeft, ArrowRight,
  CheckCircle, GraduationCap, MapPin, Zap, Loader2, ShieldAlert,
} from 'lucide-react';
import { useFlutterwave, closePaymentModal } from 'flutterwave-react-v3';

/* ─── Campus / Hostel data ─────────────────────────────────────── */

const LEGACY_HOSTELS = {
  male: ['Peace Hostel', 'Champions Hostel', 'Grace Hostel', 'Love Hostel', 'Splendor Hostel', 'Above Only Hostel', 'Balm of Gilead'],
  female: ['Favour Hostel', 'Purpose Hostel', 'Destiny Hostel'],
};

const HERITAGE_HOSTELS = {
  male: ['Peace Hostel', 'Valor Hostel', 'Wisdom Hostel', 'Bishop Hostel'],
  female: ['Agape Hostel', 'Faith Hostel', 'Overcomers Hostel', 'Virtue Hostel', 'Wisdom Hostel', 'Bishop Hostel'],
};

const CAMPUSES = ['Legacy Campus', 'Heritage Campus'] as const;
const LEVELS = ['100 Level', '200 Level', '300 Level', '400 Level'] as const;

function getHostels(campus: string, gender: 'male' | 'female'): string[] {
  if (campus === 'Heritage Campus') return HERITAGE_HOSTELS[gender];
  if (campus === 'Legacy Campus') return LEGACY_HOSTELS[gender];
  return [];
}

/* ─── Styles ───────────────────────────────────────────────────── */

const labelStyle = {
  display: 'block' as const, color: '#888', fontSize: 11,
  fontWeight: 700 as const, marginBottom: 7, letterSpacing: 0.6,
  textTransform: 'uppercase' as const,
};

function InputRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#888', display: 'flex', pointerEvents: 'none' }}>
          {icon}
        </div>
        {children}
      </div>
    </div>
  );
}

/* ─── Main Component ───────────────────────────────────────────── */

const STORAGE_KEY = (uid: string) => `foundit_onboarding_${uid}`;

export default function OnboardingPage() {
  const { user, profile, refreshProfile } = useAuth();
  const { theme } = useTheme();
  const nav = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [saving, setSaving] = useState(false);
  const [paymentWall, setPaymentWall] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const txRef = useRef(`foundit-100l-${user?.uid}-${Date.now()}`);

  const [form, setForm] = useState({
    name: '',
    matric: '',
    gender: 'male' as 'male' | 'female',
    level: '',
    campus: '',
    hostel: '',
    room: '',
  });

  /* ── Redirect if already onboarded ── */
  useEffect(() => {
    if (profile?.onboarded) {
      if (profile?.planSelected) nav('/');
      else nav('/plan');
    }
  }, [profile, nav]);

  /* ── Load saved draft from localStorage ── */
  useEffect(() => {
    if (!user?.uid) return;
    const raw = localStorage.getItem(STORAGE_KEY(user.uid));
    if (!raw) return;
    try {
      const saved = JSON.parse(raw);
      if (saved.form) setForm(f => ({ ...f, ...saved.form }));
      if (saved.step) setStep(saved.step);
      if (saved.paymentWall) setPaymentWall(saved.paymentWall);
    } catch { /* ignore */ }
  }, [user?.uid]);

  /* ── Persist draft to localStorage on every change ── */
  useEffect(() => {
    if (!user?.uid) return;
    localStorage.setItem(STORAGE_KEY(user.uid), JSON.stringify({ form, step, paymentWall }));
  }, [form, step, paymentWall, user?.uid]);

  /* ── Clear hostel when campus or gender changes ── */
  const setGender = (g: 'male' | 'female') => setForm(f => ({ ...f, gender: g, hostel: '' }));
  const setCampus = (c: string) => setForm(f => ({ ...f, campus: c, hostel: '' }));

  const filteredHostels = getHostels(form.campus, form.gender);

  /* ── Flutterwave config for 100L ── */
  const flutterwaveConfig = {
    public_key: import.meta.env.VITE_FLUTTERWAVE_CLIENT_ID as string,
    tx_ref: txRef.current,
    amount: 4000,
    currency: 'NGN',
    payment_options: 'card,ussd,banktransfer',
    customer: {
      email: user?.email || '',
      name: form.name || user?.displayName || '',
      phone_number: '',
    },
    customizations: {
      title: 'FoundIt BIU — 100L Activation',
      description: '100 Level account activation fee — ₦4,000',
      logo: 'https://foundit-71117.firebaseapp.com/favicon.ico',
    },
  };

  const handleFlutterPayment = useFlutterwave(flutterwaveConfig);

  /* ── Save profile to Firestore ── */
  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        name: form.name.trim(),
        matric: form.matric.trim(),
        gender: form.gender,
        campus: form.campus,
        hostel: form.hostel,
        room: form.room.trim(),
        level: form.level,
        onboarded: true,
        updatedAt: serverTimestamp(),
      });
      const chatId = form.gender === 'male' ? 'boys_general' : 'girls_general';
      await setDoc(doc(db, 'groupChatMembers', chatId, 'members', user.uid), {
        uid: user.uid,
        name: form.name.trim(),
        joinedAt: serverTimestamp(),
      });
      await refreshProfile();
      if (form.level === '100 Level') {
        setPaymentWall(true);
      } else {
        localStorage.removeItem(STORAGE_KEY(user.uid!));
        nav('/plan');
      }
    } catch (e) { console.error(e); }
    finally { setSaving(false); }
  };

  /* ── 100L payment handler ── */
  const handleActivationPayment = () => {
    handleFlutterPayment({
      callback: async (response) => {
        closePaymentModal();
        if (response.status === 'successful') {
          setPaymentProcessing(true);
          try {
            await updateDoc(doc(db, 'users', user!.uid), {
              activationPaid: true,
              activationTxRef: response.tx_ref,
              activationFlwRef: response.flw_ref,
              activationPaidAt: new Date().toISOString(),
            });
            await refreshProfile();
            localStorage.removeItem(STORAGE_KEY(user!.uid));
            nav('/plan');
          } finally {
            setPaymentProcessing(false);
          }
        }
      },
      onClose: () => {},
    });
  };

  const inputStyle = {
    width: '100%', padding: '13px 16px 13px 44px', borderRadius: 14,
    background: theme.inputBg, border: `1.5px solid ${theme.inputBorder}`,
    color: theme.text, fontSize: 14, fontFamily: FONT,
    outline: 'none', boxSizing: 'border-box' as const,
  };

  /* ══════════════════════════════════════════════
     PAYMENT WALL — strict, no bypass
  ══════════════════════════════════════════════ */
  if (paymentWall) {
    return (
      <div style={{
        minHeight: '100vh', background: theme.bg, fontFamily: FONT,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: '24px 20px',
      }}>
        <div style={{ maxWidth: 440, width: '100%' }}>
          <div style={{ ...glassCard(theme), padding: '32px 24px' }}>

            {/* Icon */}
            <div style={{ textAlign: 'center', marginBottom: 22 }}>
              <div style={{
                width: 70, height: 70, borderRadius: 22, margin: '0 auto 16px',
                background: 'linear-gradient(135deg, #f39c12, #e67e22)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 6px 28px rgba(243,156,18,0.4)',
              }}>
                <ShieldAlert size={32} color="white" />
              </div>
              <h2 style={{ color: theme.text, fontSize: 22, fontWeight: 900, margin: '0 0 8px' }}>
                100 Level Activation Required
              </h2>
              <p style={{ color: theme.subtext, fontSize: 13, margin: 0, lineHeight: 1.6 }}>
                All 100 Level students must pay a one-time activation fee to access FoundIt BIU.
                This cannot be skipped.
              </p>
            </div>

            {/* Amount box */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(243,156,18,0.12), rgba(230,126,34,0.08))',
              border: '1.5px solid rgba(243,156,18,0.35)',
              borderRadius: 16, padding: '20px', marginBottom: 20, textAlign: 'center',
            }}>
              <div style={{ color: theme.dimtext, fontSize: 11, fontWeight: 700, letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 6 }}>
                Activation Fee
              </div>
              <div style={{ color: '#f39c12', fontSize: 40, fontWeight: 900, letterSpacing: -1, lineHeight: 1 }}>
                ₦4,000
              </div>
              <div style={{ color: theme.dimtext, fontSize: 12, marginTop: 6 }}>One-time · Non-refundable</div>
            </div>

            {/* What you get */}
            <div style={{
              background: theme.inputBg, border: `1px solid ${theme.inputBorder}`,
              borderRadius: 14, padding: '14px 16px', marginBottom: 22,
            }}>
              <div style={{ color: theme.subtext, fontSize: 11, fontWeight: 700, letterSpacing: 0.6, marginBottom: 10, textTransform: 'uppercase' }}>
                What you get
              </div>
              {[
                'Full access to FoundIt BIU',
                'Report lost & found items on campus',
                'Anonymous in-app chat',
                'Hostel group chats',
              ].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 7 }}>
                  <CheckCircle size={13} color={CYAN} style={{ flexShrink: 0 }} />
                  <span style={{ color: theme.subtext, fontSize: 12 }}>{item}</span>
                </div>
              ))}
            </div>

            {/* Pay button */}
            <button
              onClick={handleActivationPayment}
              disabled={paymentProcessing}
              style={{
                width: '100%', padding: '15px', borderRadius: 14,
                background: 'linear-gradient(135deg, #f39c12, #e67e22)',
                border: 'none', color: 'white', fontWeight: 900, fontSize: 15,
                cursor: paymentProcessing ? 'not-allowed' : 'pointer',
                fontFamily: FONT, opacity: paymentProcessing ? 0.7 : 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                boxShadow: '0 4px 20px rgba(243,156,18,0.4)',
              }}>
              {paymentProcessing
                ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Activating…</>
                : <><Zap size={16} /> Pay ₦4,000 & Activate Account</>
              }
            </button>

            <p style={{ color: theme.dimtext, fontSize: 11, textAlign: 'center', marginTop: 14, lineHeight: 1.5 }}>
              Secured by Flutterwave · Pay by card, USSD, or bank transfer
            </p>
          </div>
        </div>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  /* ══════════════════════════════════════════════
     MAIN ONBOARDING FORM
  ══════════════════════════════════════════════ */
  return (
    <div style={{
      minHeight: '100vh', background: theme.bg, fontFamily: FONT,
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'flex-start', padding: '40px 20px 40px',
    }}>
      <div style={{ maxWidth: 440, width: '100%' }}>

        {/* Header */}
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

        {/* Step indicator */}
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

          {/* ── STEP 1: Personal Info ── */}
          {step === 1 && (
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
                  placeholder="e.g. BIU/2024/CS/001"
                  value={form.matric}
                  onChange={e => setForm(f => ({ ...f, matric: e.target.value }))}
                />
              </InputRow>

              {/* Level */}
              <div>
                <label style={{ ...labelStyle, color: theme.subtext }}>Academic Level</label>
                <div style={{ position: 'relative' }}>
                  <GraduationCap size={16} color={theme.dimtext} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <select
                    style={{ ...inputStyle, appearance: 'none' } as any}
                    value={form.level}
                    onChange={e => setForm(f => ({ ...f, level: e.target.value }))}>
                    <option value="">Select your level…</option>
                    {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
                {form.level === '100 Level' && (
                  <div style={{
                    marginTop: 8, padding: '9px 12px', borderRadius: 10,
                    background: 'rgba(243,156,18,0.1)', border: '1px solid rgba(243,156,18,0.3)',
                    color: '#f39c12', fontSize: 12, fontWeight: 600,
                  }}>
                    ⚠️ 100 Level requires a ₦4,000 activation fee to proceed.
                  </div>
                )}
              </div>

              {/* Gender */}
              <div>
                <label style={{ ...labelStyle, color: theme.subtext }}>Gender</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  {(['male', 'female'] as const).map(g => (
                    <button key={g} onClick={() => setGender(g)} style={{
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
                  background: (!form.name.trim() || !form.matric.trim() || !form.level)
                    ? theme.card
                    : `linear-gradient(135deg, ${PINK}, #e0304a)`,
                  border: 'none', color: 'white', fontWeight: 800, fontSize: 15,
                  fontFamily: FONT, marginTop: 4,
                  boxShadow: (!form.name.trim() || !form.matric.trim() || !form.level)
                    ? 'none' : '0 4px 20px rgba(255,77,109,0.35)',
                  transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                }}>
                Next <ArrowRight size={17} />
              </button>
            </div>
          )}

          {/* ── STEP 2: Campus + Hostel ── */}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <h3 style={{ color: theme.text, margin: '0 0 2px', fontSize: 17, fontWeight: 800 }}>Campus & Hostel</h3>

              {/* Campus */}
              <div>
                <label style={{ ...labelStyle, color: theme.subtext }}>Campus</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  {CAMPUSES.map(c => (
                    <button key={c} onClick={() => setCampus(c)} style={{
                      flex: 1, padding: '12px 6px', borderRadius: 14, cursor: 'pointer',
                      border: `2px solid ${form.campus === c ? PINK : theme.cardBorder}`,
                      background: form.campus === c ? `rgba(255,77,109,0.12)` : theme.card,
                      color: form.campus === c ? PINK : theme.subtext,
                      fontWeight: 700, fontSize: 13, fontFamily: FONT, transition: 'all 0.2s',
                    }}>
                      <MapPin size={13} style={{ marginBottom: 3 }} />
                      <br />{c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hostel — only shown after campus is selected */}
              {form.campus && (
                <div>
                  <label style={{ ...labelStyle, color: theme.subtext }}>Your Hostel</label>
                  <div style={{ position: 'relative' }}>
                    <Building2 size={16} color={theme.dimtext} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    <select
                      style={{ ...inputStyle, appearance: 'none' } as any}
                      value={form.hostel}
                      onChange={e => setForm(f => ({ ...f, hostel: e.target.value }))}>
                      <option value="">Select your hostel…</option>
                      {filteredHostels.map(h => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Room */}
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
                <button
                  onClick={handleSave}
                  disabled={!form.campus || !form.hostel || !form.room.trim() || saving}
                  style={{
                    flex: 1, padding: '13px', borderRadius: 14, cursor: 'pointer',
                    background: (!form.campus || !form.hostel || !form.room.trim() || saving)
                      ? theme.card
                      : `linear-gradient(135deg, ${PINK}, #e0304a)`,
                    border: 'none', color: 'white', fontWeight: 800, fontSize: 15,
                    fontFamily: FONT,
                    boxShadow: (!form.campus || !form.hostel || !form.room.trim())
                      ? 'none' : '0 4px 20px rgba(255,77,109,0.35)',
                    transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  }}>
                  {saving
                    ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Saving…</>
                    : <><CheckCircle size={17} /> Finish Setup</>
                  }
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
