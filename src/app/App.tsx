import { useState } from 'react';
import { OnboardingScreen } from './components/screens/Onboarding';
import { HomeScreen } from './components/screens/HomeScreen';
import { ReportFormScreen } from './components/screens/ReportForm';
import { LiveFeedScreen } from './components/screens/LiveFeed';
import { MatchFoundScreen } from './components/screens/MatchFound';
import { AdminDashboardScreen } from './components/screens/AdminDashboard';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { FONT } from './components/shared';

const SCREENS = [
  { id: 'onboarding', label: 'Onboarding', num: '01', component: OnboardingScreen },
  { id: 'home', label: 'Home', num: '02', component: HomeScreen },
  { id: 'report', label: 'Report Form', num: '03', component: ReportFormScreen },
  { id: 'feed', label: 'Live Feed', num: '04', component: LiveFeedScreen },
  { id: 'match', label: 'Match + Chat', num: '05', component: MatchFoundScreen },
  { id: 'admin', label: 'Admin Panel', num: '06', component: AdminDashboardScreen },
  { id: 'profile', label: 'Profile', num: '07', component: ProfileScreen },
];

const PAGE_BG = 'linear-gradient(150deg, #06050f 0%, #08061a 50%, #050510 100%)';
const ACCENT = '#ff4d6d';
const CYAN = '#00f5ff';

export default function App() {
  const [active, setActive] = useState(0);
  const ActiveScreen = SCREENS[active].component;

  return (
    <div style={{
      minHeight: '100vh', background: PAGE_BG, fontFamily: FONT,
      display: 'flex', flexDirection: 'column',
    }}>

      {/* Page header */}
      <div style={{
        padding: '20px 28px 0',
        background: 'rgba(255,255,255,0.03)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}>
        {/* Brand row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 24, filter: 'drop-shadow(0 0 12px rgba(255,77,109,0.7))' }}>🔍</span>
            <div>
              <div style={{ color: 'white', fontWeight: 900, fontSize: 18, letterSpacing: -0.5 }}>
                Found<span style={{ color: ACCENT }}>It</span> BIU
              </div>
              <div style={{ color: 'rgba(255,255,255,0.38)', fontSize: 11, fontWeight: 500, letterSpacing: 0.3 }}>
                Mobile App UI Design Showcase
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <div style={{ width: 8, height: 8, borderRadius: 4, background: ACCENT, boxShadow: `0 0 8px ${ACCENT}` }} />
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, fontWeight: 600 }}>LOST</span>
            </div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <div style={{ width: 8, height: 8, borderRadius: 4, background: CYAN, boxShadow: `0 0 8px ${CYAN}` }} />
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, fontWeight: 600 }}>FOUND</span>
            </div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <div style={{ width: 8, height: 8, borderRadius: 4, background: '#ffd93d', boxShadow: '0 0 8px #ffd93d' }} />
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, fontWeight: 600 }}>MATCHES</span>
            </div>
          </div>
        </div>

        {/* Screen tabs */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 0 }}>
          {SCREENS.map((s, i) => (
            <button key={s.id} onClick={() => setActive(i)} style={{
              padding: '8px 14px 10px', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
              fontSize: 12, fontWeight: 700, borderRadius: '10px 10px 0 0',
              background: active === i
                ? 'rgba(255,255,255,0.06)'
                : 'transparent',
              color: active === i ? 'white' : 'rgba(255,255,255,0.42)',
              borderBottom: active === i ? `2px solid ${ACCENT}` : '2px solid transparent',
              transition: 'all 0.2s',
              letterSpacing: 0.1,
            }}>
              <span style={{ color: active === i ? ACCENT : 'rgba(255,255,255,0.25)', marginRight: 6, fontSize: 10 }}>
                {s.num}
              </span>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Column headers */}
      <div style={{
        display: 'flex', justifyContent: 'center',
        gap: 48, padding: '20px 40px 8px',
      }}>
        <div style={{ width: 390, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <div style={{ height: 1, flex: 1, background: 'rgba(255,255,255,0.08)' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 14 }}>🌙</span>
            <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase' }}>Dark Mode</span>
          </div>
          <div style={{ height: 1, flex: 1, background: 'rgba(255,255,255,0.08)' }} />
        </div>
        <div style={{ width: 390, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <div style={{ height: 1, flex: 1, background: 'rgba(255,255,255,0.08)' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 14 }}>☀️</span>
            <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase' }}>Light Mode</span>
          </div>
          <div style={{ height: 1, flex: 1, background: 'rgba(255,255,255,0.08)' }} />
        </div>
      </div>

      {/* Phones row */}
      <div style={{
        display: 'flex', justifyContent: 'center', gap: 48,
        padding: '0 40px 48px', overflowX: 'auto',
      }}>
        {/* Dark phone */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
          <PhoneFrame dark>
            <ActiveScreen isDark={true} />
          </PhoneFrame>
        </div>

        {/* Light phone */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
          <PhoneFrame dark={false}>
            <ActiveScreen isDark={false} />
          </PhoneFrame>
        </div>
      </div>

      {/* Screen nav dots */}
      <div style={{
        display: 'flex', justifyContent: 'center', gap: 8,
        paddingBottom: 40, marginTop: -24,
      }}>
        {SCREENS.map((_, i) => (
          <button key={i} onClick={() => setActive(i)} style={{
            width: active === i ? 24 : 8, height: 8, borderRadius: 4, border: 'none', cursor: 'pointer',
            background: active === i ? ACCENT : 'rgba(255,255,255,0.18)',
            boxShadow: active === i ? `0 0 8px ${ACCENT}` : 'none',
            transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
            padding: 0,
          }} />
        ))}
      </div>
    </div>
  );
}

function PhoneFrame({ children, dark }: { children: React.ReactNode; dark: boolean }) {
  const frameColor = dark ? '#1c1a30' : '#e8e4f0';
  const frameInner = dark ? '#141228' : '#d8d4e8';
  const speaker = dark ? '#2a2840' : '#ccc8dc';
  const button = dark ? '#1a1830' : '#dddaec';

  return (
    <div style={{ position: 'relative', flexShrink: 0 }}>
      {/* Outer frame */}
      <div style={{
        width: 410, height: 880, borderRadius: 52, position: 'relative',
        background: frameColor,
        boxShadow: dark
          ? `0 0 0 1px ${frameInner}, 0 40px 100px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.05)`
          : `0 0 0 1px ${frameInner}, 0 40px 100px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.5)`,
      }}>
        {/* Side buttons */}
        <div style={{ position: 'absolute', left: -3, top: 120, width: 4, height: 32, borderRadius: '3px 0 0 3px', background: button }} />
        <div style={{ position: 'absolute', left: -3, top: 168, width: 4, height: 60, borderRadius: '3px 0 0 3px', background: button }} />
        <div style={{ position: 'absolute', left: -3, top: 242, width: 4, height: 60, borderRadius: '3px 0 0 3px', background: button }} />
        <div style={{ position: 'absolute', right: -3, top: 168, width: 4, height: 80, borderRadius: '0 3px 3px 0', background: button }} />

        {/* Inner bezel */}
        <div style={{
          position: 'absolute', top: 8, left: 8, right: 8, bottom: 8,
          borderRadius: 46, background: dark ? '#0a0818' : '#f5f0ff', overflow: 'hidden',
        }}>
          {/* Dynamic island */}
          <div style={{
            position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)',
            width: 120, height: 34, borderRadius: 17,
            background: '#000000', zIndex: 100,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
          }}>
            <div style={{ width: 10, height: 10, borderRadius: 5, background: '#1a1a1a' }} />
          </div>

          {/* Screen content */}
          <div style={{ width: 390, height: 864, marginLeft: 2, marginTop: 0, overflow: 'hidden', position: 'relative' }}>
            {children}
          </div>
        </div>

        {/* Reflective sheen */}
        <div style={{
          position: 'absolute', top: 8, left: 8, right: 8, bottom: 8,
          borderRadius: 46, pointerEvents: 'none',
          background: dark
            ? 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 40%)'
            : 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 40%)',
        }} />
      </div>
    </div>
  );
}
