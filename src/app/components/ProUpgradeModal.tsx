import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, YELLOW, FONT, glassCard } from './shared';
import {
  X, Zap, Image, CircleDollarSign, SlidersHorizontal,
  Clock, Eye, Bell, Trophy,
} from 'lucide-react';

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

const SESSION_KEY = 'foundit_pro_modal_shown';

export default function ProUpgradeModal() {
  const { profile } = useAuth();
  const { theme } = useTheme();
  const nav = useNavigate();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show for free users, once per session, after 6 seconds
    if (profile?.plan !== 'free') return;
    if (sessionStorage.getItem(SESSION_KEY)) return;

    const timer = setTimeout(() => {
      setVisible(true);
      sessionStorage.setItem(SESSION_KEY, '1');
    }, 6000);

    return () => clearTimeout(timer);
  }, [profile?.plan]);

  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,0.7)',
      backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      padding: '0 0 24px',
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

        {/* Close */}
        <button
          onClick={() => setVisible(false)}
          style={{
            position: 'absolute', top: 14, right: 14,
            width: 30, height: 30, borderRadius: 10,
            background: theme.card, border: `1px solid ${theme.cardBorder}`,
            color: theme.subtext, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
          <X size={15} />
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

        <h3 style={{
          color: theme.text, fontSize: 20, fontWeight: 900,
          margin: '0 0 6px', letterSpacing: -0.5,
        }}>
          Find your stuff <span style={{ color: PINK }}>faster</span> with Pro
        </h3>
        <p style={{ color: theme.subtext, fontSize: 13, margin: '0 0 18px', lineHeight: 1.5 }}>
          Upgrade for just <strong style={{ color: PINK }}>₦3,000/month</strong> and get every power feature unlocked.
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

        {/* CTA */}
        <button
          onClick={() => { setVisible(false); nav('/plan'); }}
          style={{
            width: '100%', padding: '14px', borderRadius: 14,
            background: `linear-gradient(135deg, ${PINK}, #c0392b)`,
            border: 'none', color: 'white', fontWeight: 900, fontSize: 15,
            cursor: 'pointer', fontFamily: FONT,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            boxShadow: `0 4px 20px rgba(255,77,109,0.4)`,
            marginBottom: 10,
          }}>
          <Zap size={16} /> Upgrade to Pro — ₦3,000/mo
        </button>

        <button
          onClick={() => setVisible(false)}
          style={{
            width: '100%', padding: '11px', borderRadius: 14,
            background: 'none', border: `1px solid ${theme.cardBorder}`,
            color: theme.dimtext, fontSize: 13, fontWeight: 600,
            cursor: 'pointer', fontFamily: FONT,
          }}>
          Maybe later
        </button>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { transform: translateY(80px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
      `}</style>
    </div>
  );
}
