import { useEffect, useState, useRef } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, YELLOW, FONT, glassCard } from './shared';
import {
  X, Zap, Image, CircleDollarSign, SlidersHorizontal,
  Clock, Eye, Bell, Trophy, Loader2,
} from 'lucide-react';
import { useFlutterwave, closePaymentModal } from 'flutterwave-react-v3';

const PRO_HIGHLIGHTS = [
  { icon: <Zap size={15} />, text: 'Priority Posting — top of feed instantly' },
  { icon: <Image size={15} />, text: 'Up to 5 photos + video per post' },
  { icon: <CircleDollarSign size={15} />, text: 'Add ₦ bounty badge to attract finders' },
  { icon: <SlidersHorizontal size={15} />, text: 'Advanced filters by date & block' },
  { icon: <Clock size={15} />, text: '60-day posts vs 30 days on Free' },
  { icon: <Eye size={15} />, text: 'Read receipts in chats' },
  { icon: <Bell size={15} />, text: 'Custom keyword alerts' },
  { icon: <Trophy size={15} />, text: 'Pro Guardian badge + leaderboard' },
];

const COOLDOWN_SECS = 6;
const RESHOW_INTERVAL = 10_000;

export default function ProUpgradeModal() {
  const { user, profile, refreshProfile } = useAuth();
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [upgrading, setUpgrading] = useState(false);
  const cooldownRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const reshowRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ── Flutterwave config ── */
  const flutterwaveConfig = {
    public_key: import.meta.env.VITE_FLUTTERWAVE_CLIENT_ID as string,
    tx_ref: `foundit-pro-${user?.uid}-${Date.now()}`,
    amount: 3000,
    currency: 'NGN',
    payment_options: 'card,ussd,banktransfer',
    customer: {
      email: user?.email || '',
      name: profile?.name || user?.displayName || '',
      phone_number: '',
    },
    customizations: {
      title: 'FoundIt BIU Pro',
      description: 'Pro Student Plan — ₦3,000/month',
      logo: 'https://foundit-71117.firebaseapp.com/favicon.ico',
    },
  };

  const handleFlutterPayment = useFlutterwave(flutterwaveConfig);

  /* ── Show modal every 10s for free users ── */
  const startCooldown = () => {
    setCooldown(COOLDOWN_SECS);
    if (cooldownRef.current) clearInterval(cooldownRef.current);
    cooldownRef.current = setInterval(() => {
      setCooldown(prev => {
        if (prev <= 1) { clearInterval(cooldownRef.current!); return 0; }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    if (profile?.plan !== 'free') return;

    const firstTimer = setTimeout(() => {
      setVisible(true);
      startCooldown();
    }, 6000);

    return () => {
      clearTimeout(firstTimer);
      if (reshowRef.current) clearTimeout(reshowRef.current);
      if (cooldownRef.current) clearInterval(cooldownRef.current);
    };
  }, [profile?.plan]);

  const handleDismiss = () => {
    if (cooldown > 0) return;
    setVisible(false);
    if (reshowRef.current) clearTimeout(reshowRef.current);
    reshowRef.current = setTimeout(() => {
      setVisible(true);
      startCooldown();
    }, RESHOW_INTERVAL);
  };

  /* ── Pay now ── */
  const handleUpgrade = () => {
    handleFlutterPayment({
      callback: async (response) => {
        closePaymentModal();
        if (response.status === 'successful') {
          setUpgrading(true);
          try {
            await updateDoc(doc(db, 'users', user!.uid), {
              plan: 'pro',
              proSince: new Date().toISOString(),
              proTxRef: response.tx_ref,
              proFlwRef: response.flw_ref,
            });
            await refreshProfile();
            setVisible(false);
          } finally {
            setUpgrading(false);
          }
        }
      },
      onClose: () => {},
    });
  };

  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,0.72)',
      backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      padding: '0 16px 24px',
      animation: 'fadeIn 0.3s ease',
    }}>
      <div style={{
        maxWidth: 460, width: '100%',
        ...glassCard(theme),
        padding: '26px 22px',
        borderRadius: 24,
        border: `2px solid ${PINK}44`,
        boxShadow: `0 -8px 40px rgba(255,77,109,0.2), 0 20px 60px rgba(0,0,0,0.4)`,
        animation: 'slideUp 0.35s cubic-bezier(0.34,1.56,0.64,1)',
        position: 'relative',
      }}>

        {/* Close X — locked during cooldown */}
        <button
          onClick={handleDismiss}
          disabled={cooldown > 0}
          style={{
            position: 'absolute', top: 14, right: 14,
            width: 34, height: 34, borderRadius: 10,
            background: cooldown > 0 ? `${PINK}18` : theme.card,
            border: `1px solid ${cooldown > 0 ? PINK + '44' : theme.cardBorder}`,
            color: cooldown > 0 ? PINK : theme.subtext,
            cursor: cooldown > 0 ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, fontWeight: 800, fontFamily: FONT,
            transition: 'all 0.2s',
          }}>
          {cooldown > 0 ? cooldown : <X size={15} />}
        </button>

        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: `linear-gradient(135deg, ${YELLOW}22, ${PINK}22)`,
          border: `1px solid ${YELLOW}44`,
          borderRadius: 20, padding: '4px 12px', marginBottom: 14,
        }}>
          <Trophy size={12} color={YELLOW} />
          <span style={{ color: YELLOW, fontSize: 11, fontWeight: 800, letterSpacing: 0.5 }}>
            UPGRADE TO PRO
          </span>
        </div>

        <h3 style={{ color: theme.text, fontSize: 20, fontWeight: 900, margin: '0 0 6px', letterSpacing: -0.5 }}>
          Find your stuff <span style={{ color: PINK }}>faster</span> with Pro
        </h3>
        <p style={{ color: theme.subtext, fontSize: 13, margin: '0 0 18px', lineHeight: 1.5 }}>
          Upgrade for just <strong style={{ color: PINK }}>₦3,000/month</strong> and unlock every power feature.
        </p>

        {/* Feature grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 20 }}>
          {PRO_HIGHLIGHTS.map(f => (
            <div key={f.text} style={{
              display: 'flex', alignItems: 'flex-start', gap: 7,
              padding: '9px 10px', borderRadius: 10,
              background: `${PINK}08`, border: `1px solid ${PINK}18`,
            }}>
              <span style={{ color: PINK, flexShrink: 0, marginTop: 1 }}>{f.icon}</span>
              <span style={{ color: theme.subtext, fontSize: 11, lineHeight: 1.4 }}>{f.text}</span>
            </div>
          ))}
        </div>

        {/* Upgrade CTA — triggers Flutterwave directly */}
        <button
          onClick={handleUpgrade}
          disabled={upgrading}
          style={{
            width: '100%', padding: '14px', borderRadius: 14,
            background: upgrading ? `${PINK}88` : `linear-gradient(135deg, ${PINK}, #c0392b)`,
            border: 'none', color: 'white', fontWeight: 900, fontSize: 15,
            cursor: upgrading ? 'not-allowed' : 'pointer', fontFamily: FONT,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            boxShadow: `0 4px 20px rgba(255,77,109,0.4)`,
            marginBottom: 10, transition: 'all 0.2s',
          }}>
          {upgrading
            ? <><Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} /> Activating Pro…</>
            : <><Zap size={16} /> Upgrade to Pro — ₦3,000/mo</>
          }
        </button>

        {/* Dismiss — locked with countdown */}
        <button
          onClick={handleDismiss}
          disabled={cooldown > 0}
          style={{
            width: '100%', padding: '11px', borderRadius: 14,
            background: 'none',
            border: `1px solid ${cooldown > 0 ? PINK + '33' : theme.cardBorder}`,
            color: cooldown > 0 ? PINK : theme.dimtext,
            fontSize: 13, fontWeight: 600,
            cursor: cooldown > 0 ? 'not-allowed' : 'pointer',
            fontFamily: FONT, transition: 'all 0.2s',
          }}>
          {cooldown > 0 ? `Maybe later (${cooldown}s)` : 'Maybe later'}
        </button>
      </div>

      <style>{`
        @keyframes fadeIn  { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { transform: translateY(80px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
        @keyframes spin    { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }
      `}</style>
    </div>
  );
}
