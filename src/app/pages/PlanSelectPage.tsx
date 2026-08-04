import { useNavigate } from 'react-router';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, YELLOW, FONT, glassCard } from '../components/shared';
import {
  Zap, Image, CircleDollarSign, SlidersHorizontal, Clock,
  Eye, Bell, Trophy, CheckCircle, Lock, Loader2
} from 'lucide-react';
import { useFlutterwave, closePaymentModal } from 'flutterwave-react-v3';
import { useState } from 'react';

const PRO_FEATURES = [
  { icon: <Zap size={18} />, title: 'Priority Posting', desc: 'Posts appear at top of feed instantly' },
  { icon: <Image size={18} />, title: 'Unlimited Photos', desc: 'Up to 5 photos + video per post' },
  { icon: <CircleDollarSign size={18} />, title: 'Bounty System', desc: 'Add ₦ reward badge to attract finders' },
  { icon: <SlidersHorizontal size={18} />, title: 'Advanced Filters', desc: 'Filter by date, block, "today only"' },
  { icon: <Clock size={18} />, title: 'Extended Expiry', desc: 'Posts live 60 days vs 30 days' },
  { icon: <Eye size={18} />, title: 'Read Receipts', desc: 'See when finder read your message' },
  { icon: <Bell size={18} />, title: 'Custom Alerts', desc: 'Notify me if "Oraimo charger" posted' },
  { icon: <Trophy size={18} />, title: 'Pro Guardian Badge', desc: 'Premium badge + leaderboard access' },
];

const FREE_FEATURES = [
  'Report Lost/Found with 1 photo',
  'Live feed for your hostel',
  'Smart category search & filters',
  'Anonymous in-app chat per item',
  'Push notifications for matches',
  'Auto 30-day expiry + archive',
  'Admin verification before post goes live',
  'Boys & Girls hostel group chat',
  'Auto day/night glassmorphism theme',
  'Reputation badge system',
];

const PRO_AMOUNT = 3000; // ₦3,000/month

export default function PlanSelectPage() {
  const { user, profile, refreshProfile } = useAuth();
  const { theme } = useTheme();
  const nav = useNavigate();
  const [upgrading, setUpgrading] = useState(false);

  const flutterwaveConfig = {
    public_key: import.meta.env.VITE_FLUTTERWAVE_PUBLIC_KEY as string,
    tx_ref: `foundit-pro-${user?.uid}-${Date.now()}`,
    amount: PRO_AMOUNT,
    currency: 'NGN',
    payment_options: 'card,ussd,banktransfer',
    customer: {
      email: user?.email || '',
      name: profile?.name || user?.displayName || '',
      phone_number: '',
    },
    customizations: {
      title: 'FoundIt BIU Pro',
      description: 'Pro Student Plan – ₦3,000/month',
      logo: 'https://foundit-71117.firebaseapp.com/favicon.ico',
    },
  };

  const handleFlutterPayment = useFlutterwave(flutterwaveConfig);

  const chooseFree = async () => {
    if (!user) return;
    await updateDoc(doc(db, 'users', user.uid), { plan: 'free', planSelected: true });
    await refreshProfile();
    nav('/');
  };

  const choosePro = () => {
    if (!user) return;
    handleFlutterPayment({
      callback: async (response) => {
        closePaymentModal();
        if (response.status === 'successful') {
          setUpgrading(true);
          try {
            await updateDoc(doc(db, 'users', user.uid), {
              plan: 'pro',
              planSelected: true,
              proSince: new Date().toISOString(),
              proTxRef: response.tx_ref,
              proFlwRef: response.flw_ref,
            });
            await refreshProfile();
            nav('/');
          } finally {
            setUpgrading(false);
          }
        }
      },
      onClose: () => {},
    });
  };

  return (
    <div style={{
      minHeight: '100vh', background: theme.bg, fontFamily: FONT,
      padding: '28px 20px 44px', display: 'flex',
      flexDirection: 'column', alignItems: 'center',
    }}>
      <div style={{ maxWidth: 480, width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            width: 60, height: 60, borderRadius: 20, margin: '0 auto 14px',
            background: `linear-gradient(135deg, ${PINK}, #c0392b)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 6px 24px rgba(255,77,109,0.35)`,
          }}>
            <CheckCircle size={28} color="white" />
          </div>
          <h2 style={{ color: theme.text, fontSize: 24, fontWeight: 900, margin: '0 0 6px', letterSpacing: -0.5 }}>
            You're almost in!
          </h2>
          <p style={{ color: theme.subtext, fontSize: 14, margin: 0 }}>
            Choose how you want to use FoundIt BIU
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* FREE CARD */}
          <div style={{
            ...glassCard(theme), padding: '22px',
            border: `2px solid ${CYAN}`,
            boxShadow: `0 0 24px rgba(0,245,255,0.1)`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div>
                <div style={{ color: CYAN, fontWeight: 900, fontSize: 18, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle size={18} color={CYAN} /> Free
                </div>
                <div style={{ color: theme.subtext, fontSize: 12, marginTop: 2 }}>Forever free for all BIU students</div>
              </div>
              <div style={{ color: CYAN, fontSize: 22, fontWeight: 900 }}>₦0</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 18 }}>
              {FREE_FEATURES.map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle size={13} color={CYAN} style={{ flexShrink: 0 }} />
                  <span style={{ color: theme.subtext, fontSize: 12 }}>{f}</span>
                </div>
              ))}
            </div>

            <button onClick={chooseFree} style={{
              width: '100%', padding: '13px', borderRadius: 14,
              background: `rgba(0,245,255,0.08)`,
              border: `1.5px solid ${CYAN}`,
              color: CYAN, fontWeight: 800, fontSize: 14,
              cursor: 'pointer', fontFamily: FONT,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            }}>
              Continue Free →
            </button>
          </div>

          {/* PRO CARD */}
          <div style={{
            ...glassCard(theme), padding: '22px',
            border: `2px solid ${PINK}`,
            boxShadow: `0 0 24px rgba(255,77,109,0.12)`,
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: 14, right: 14,
              background: `linear-gradient(135deg, ${YELLOW}, #d4a000)`,
              color: '#000', fontSize: 9, fontWeight: 900,
              padding: '4px 10px', borderRadius: 20, letterSpacing: 1,
            }}>
              MOST POPULAR
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div>
                <div style={{ color: PINK, fontWeight: 900, fontSize: 18, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Trophy size={18} color={PINK} /> Pro Student
                </div>
                <div style={{ color: theme.subtext, fontSize: 12, marginTop: 2 }}>For power users & frequent losers</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: PINK, fontSize: 20, fontWeight: 900 }}>₦3,000</div>
                <div style={{ color: theme.dimtext, fontSize: 10 }}>/month</div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 18 }}>
              {PRO_FEATURES.map(f => (
                <div key={f.title} style={{
                  ...glassCard(theme), padding: '11px 10px', borderRadius: 12,
                }}>
                  <div style={{ color: PINK, marginBottom: 5 }}>{f.icon}</div>
                  <div style={{ color: theme.text, fontSize: 11, fontWeight: 700, marginBottom: 2 }}>{f.title}</div>
                  <div style={{ color: theme.dimtext, fontSize: 10, lineHeight: 1.4 }}>{f.desc}</div>
                </div>
              ))}
            </div>

            <button
              onClick={choosePro}
              disabled={upgrading}
              style={{
                width: '100%', padding: '13px', borderRadius: 14,
                background: `linear-gradient(135deg, ${PINK}, #c0392b)`,
                border: 'none',
                color: '#fff', fontWeight: 800, fontSize: 14,
                cursor: upgrading ? 'not-allowed' : 'pointer',
                fontFamily: FONT, opacity: upgrading ? 0.7 : 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                boxShadow: `0 4px 18px rgba(255,77,109,0.4)`,
              }}>
              {upgrading
                ? <><Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} /> Activating Pro…</>
                : <><Zap size={15} /> Upgrade to Pro — ₦3,000/mo</>
              }
            </button>
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
