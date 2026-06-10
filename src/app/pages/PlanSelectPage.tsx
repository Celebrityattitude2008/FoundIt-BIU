import { useNavigate } from 'react-router';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { PINK, CYAN, YELLOW, FONT, glassCard } from '../components/shared';

const PRO_FEATURES = [
  { icon: '⚡', title: 'Priority Posting', desc: 'Your posts appear at the top of feed instantly' },
  { icon: '📸', title: 'Unlimited Photos', desc: 'Up to 5 photos + video evidence per post' },
  { icon: '💰', title: 'Bounty System', desc: 'Add ₦ reward badge to attract finders faster' },
  { icon: '🔍', title: 'Advanced Filters', desc: 'Filter by date, block, "lost today only"' },
  { icon: '⏱️', title: 'Extended Expiry', desc: 'Posts stay live 60 days instead of 30' },
  { icon: '✅', title: 'Read Receipts', desc: 'See when finder has read your message' },
  { icon: '🔔', title: 'Custom Alerts', desc: 'Notify me if "Oraimo charger" posted anywhere' },
  { icon: '🏆', title: 'Pro Guardian Badge', desc: 'Premium badge on profile + leaderboard access' },
];

export default function PlanSelectPage() {
  const { user, refreshProfile } = useAuth();
  const { theme, isDark } = useTheme();
  const nav = useNavigate();

  const chooseFree = async () => {
    if (!user) return;
    await updateDoc(doc(db, 'users', user.uid), { plan: 'free', planSelected: true });
    await refreshProfile();
    nav('/');
  };

  return (
    <div style={{
      minHeight: '100vh', background: theme.bg, fontFamily: FONT,
      padding: '32px 20px 40px', display: 'flex',
      flexDirection: 'column', alignItems: 'center',
    }}>
      <div style={{ maxWidth: 480, width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <span style={{ fontSize: 44 }}>🎉</span>
          <h2 style={{ color: theme.text, fontSize: 26, fontWeight: 900, margin: '12px 0 6px', letterSpacing: -0.5 }}>
            You're almost in!
          </h2>
          <p style={{ color: theme.subtext, fontSize: 14, margin: 0 }}>
            Choose how you want to use FoundIt BIU
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{
            ...glassCard(theme),
            padding: '24px',
            border: `2px solid ${CYAN}`,
            boxShadow: `0 0 24px rgba(0,245,255,0.12)`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div>
                <div style={{ color: CYAN, fontWeight: 900, fontSize: 20 }}>🟢 Free</div>
                <div style={{ color: theme.text, fontSize: 13, marginTop: 2 }}>Forever free for all BIU students</div>
              </div>
              <div style={{ color: CYAN, fontSize: 22, fontWeight: 900 }}>₦0</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
              {[
                'Report Lost/Found with 1 photo',
                'Live feed for your hostel',
                'Smart category search',
                'Anonymous in-app chat',
                'Push notifications for matches',
                'Auto 30-day expiry + archive',
                'Admin verification',
                'Day/night theme toggle',
              ].map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: CYAN, fontSize: 14 }}>✓</span>
                  <span style={{ color: theme.subtext, fontSize: 13 }}>{f}</span>
                </div>
              ))}
            </div>

            <button onClick={chooseFree} style={{
              width: '100%', padding: '14px', borderRadius: 14,
              background: `linear-gradient(135deg, ${CYAN}22, ${CYAN}11)`,
              border: `1.5px solid ${CYAN}`,
              color: CYAN, fontWeight: 800, fontSize: 15,
              cursor: 'pointer', fontFamily: FONT,
              transition: 'all 0.2s',
            }}>
              Continue Free →
            </button>
          </div>

          <div style={{
            ...glassCard(theme),
            padding: '24px',
            border: `2px solid ${PINK}`,
            boxShadow: `0 0 24px rgba(255,77,109,0.15)`,
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: 14, right: 14,
              background: `linear-gradient(135deg, ${YELLOW}, #e6a800)`,
              color: '#000', fontSize: 10, fontWeight: 900,
              padding: '4px 10px', borderRadius: 20, letterSpacing: 1,
            }}>
              COMING SOON
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div>
                <div style={{ color: PINK, fontWeight: 900, fontSize: 20 }}>💎 Pro Student</div>
                <div style={{ color: theme.subtext, fontSize: 13, marginTop: 2 }}>For power users who lose things often</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: PINK, fontSize: 20, fontWeight: 900 }}>₦3,000</div>
                <div style={{ color: theme.dimtext, fontSize: 11 }}>/month</div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
              {PRO_FEATURES.map(f => (
                <div key={f.title} style={{
                  ...glassCard(theme),
                  padding: '12px', borderRadius: 14,
                  opacity: 0.75,
                }}>
                  <div style={{ fontSize: 20, marginBottom: 4 }}>{f.icon}</div>
                  <div style={{ color: theme.text, fontSize: 12, fontWeight: 700, marginBottom: 2 }}>{f.title}</div>
                  <div style={{ color: theme.dimtext, fontSize: 10, lineHeight: 1.4 }}>{f.desc}</div>
                </div>
              ))}
            </div>

            <button disabled style={{
              width: '100%', padding: '14px', borderRadius: 14,
              background: `rgba(255,77,109,0.08)`,
              border: `1.5px solid ${PINK}44`,
              color: `${PINK}88`, fontWeight: 800, fontSize: 15,
              cursor: 'not-allowed', fontFamily: FONT,
            }}>
              🔒 Coming Soon
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
