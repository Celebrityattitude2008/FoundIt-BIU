import { getTheme, glassCard, PINK, CYAN, YELLOW, GREEN, ORANGE, FONT } from '../shared';
import { ThemeToggle } from '../ThemeToggle';

const STATS = [
  { label: 'Pending', value: '12', icon: '⏳', color: ORANGE, bg: 'rgba(255,149,0,0.12)', border: 'rgba(255,149,0,0.28)', trend: '+3' },
  { label: 'Active', value: '89', icon: '🟢', color: CYAN, bg: 'rgba(0,245,255,0.1)', border: 'rgba(0,245,255,0.22)', trend: '+11' },
  { label: 'Resolved', value: '234', icon: '🏆', color: GREEN, bg: 'rgba(48,209,88,0.1)', border: 'rgba(48,209,88,0.22)', trend: '+8' },
  { label: 'Flagged', value: '2', icon: '🚩', color: '#ff3b30', bg: 'rgba(255,59,48,0.12)', border: 'rgba(255,59,48,0.28)', trend: '−1' },
];

const PENDING = [
  { emoji: '🔌', title: 'Black Oraimo Charger', type: 'lost', user: 'Chibuzor O.', hostel: 'Aurora Boys', time: '10m ago' },
  { emoji: '🪪', title: 'Student ID Card', type: 'found', user: 'Adaeze N.', hostel: 'Stella Girls', time: '25m ago' },
  { emoji: '👜', title: 'Brown Leather Bag', type: 'lost', user: 'Emeka J.', hostel: 'Orion Boys', time: '1h ago' },
];

export function AdminDashboardScreen({ isDark }: { isDark: boolean }) {
  const c = getTheme(isDark);
  return (
    <div style={{
      width: 390, height: 844, position: 'relative', overflow: 'hidden',
      background: c.bg, fontFamily: FONT,
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Ambient */}
      <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: `radial-gradient(circle, rgba(0,245,255,${isDark ? 0.1 : 0.06}) 0%, transparent 70%)`, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 100, left: -80, width: 200, height: 200, borderRadius: '50%', background: `radial-gradient(circle, rgba(48,209,88,${isDark ? 0.08 : 0.05}) 0%, transparent 70%)`, pointerEvents: 'none' }} />

      {/* Header */}
      <div style={{
        padding: '50px 20px 14px',
        background: c.headerBg, borderBottom: `1px solid ${c.headerBorder}`,
        backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ fontSize: 18, filter: `drop-shadow(0 0 8px rgba(0,245,255,0.5))` }}>🛡️</span>
              <span style={{ color: c.text, fontWeight: 900, fontSize: 18, letterSpacing: -0.4 }}>Admin Panel</span>
              <span style={{
                background: isDark ? 'rgba(255,59,48,0.2)' : 'rgba(255,59,48,0.12)',
                border: '1px solid rgba(255,59,48,0.3)',
                color: '#ff3b30', fontSize: 9, fontWeight: 800,
                padding: '2px 7px', borderRadius: 7, letterSpacing: 0.5,
              }}>ADMIN</span>
            </div>
            <p style={{ color: c.dimtext, fontSize: 11, margin: '3px 0 0' }}>Aurora Campus · Today, Jun 10</p>
          </div>
          <ThemeToggle c={c} />
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 16, overflowY: 'hidden' }}>

        {/* Stats 2×2 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 11 }}>
          {STATS.map((s) => (
            <div key={s.label} style={{
              ...glassCard(c, { padding: '16px 14px' }),
              background: isDark ? s.bg : 'rgba(255,255,255,0.65)',
              border: `1px solid ${isDark ? s.border : s.border.replace(/[\d.]+\)$/, '0.14)')}`,
              boxShadow: isDark ? `0 0 18px ${s.color}18` : `0 2px 12px ${s.color}10`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 18 }}>{s.icon}</span>
                <span style={{
                  fontSize: 9, fontWeight: 700,
                  color: s.trend.startsWith('+') ? GREEN : '#ff3b30',
                  background: s.trend.startsWith('+') ? 'rgba(48,209,88,0.15)' : 'rgba(255,59,48,0.12)',
                  padding: '2px 6px', borderRadius: 6,
                }}>{s.trend} today</span>
              </div>
              <div style={{ color: s.color, fontSize: 30, fontWeight: 900, lineHeight: 1, letterSpacing: -1 }}>{s.value}</div>
              <div style={{ color: c.subtext, fontSize: 12, fontWeight: 600, marginTop: 3 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Section header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ color: c.text, fontSize: 15, fontWeight: 800 }}>Pending Review</div>
            <div style={{ color: c.dimtext, fontSize: 11 }}>Swipe to approve or reject</div>
          </div>
          <span style={{ color: CYAN, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>See all 12 →</span>
        </div>

        {/* Pending items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {PENDING.map((item, i) => {
            const itemColor = item.type === 'lost' ? PINK : CYAN;
            return (
              <div key={i} style={{
                ...glassCard(c, { padding: '13px 14px' }),
                display: 'flex', alignItems: 'center', gap: 10,
                border: `1px solid ${itemColor}${isDark ? '28' : '18'}`,
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                  background: `${itemColor}${isDark ? '18' : '12'}`,
                  border: `1px solid ${itemColor}38`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
                }}>{item.emoji}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ color: c.text, fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</div>
                  <div style={{ display: 'flex', gap: 5, alignItems: 'center', marginTop: 2 }}>
                    <span style={{
                      padding: '1px 6px', borderRadius: 5, fontSize: 8, fontWeight: 900,
                      background: `${itemColor}20`, color: itemColor, textTransform: 'uppercase',
                    }}>{item.type}</span>
                    <span style={{ color: c.dimtext, fontSize: 10 }}>by {item.user}</span>
                    <span style={{ color: c.dimtext, fontSize: 10 }}>· {item.hostel}</span>
                  </div>
                  <div style={{ color: c.dimtext, fontSize: 10, marginTop: 1 }}>{item.time}</div>
                </div>
                <div style={{ display: 'flex', gap: 7 }}>
                  <button style={{
                    width: 34, height: 34, borderRadius: 10, border: 'none', cursor: 'pointer',
                    background: 'rgba(48,209,88,0.18)', color: GREEN, fontSize: 16, fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>✓</button>
                  <button style={{
                    width: 34, height: 34, borderRadius: 10, border: 'none', cursor: 'pointer',
                    background: 'rgba(255,59,48,0.14)', color: '#ff3b30', fontSize: 16, fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>✗</button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick actions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            { label: 'Export Report', icon: '📊', color: CYAN },
            { label: 'Send Campus Alert', icon: '📢', color: PINK },
          ].map((a) => (
            <button key={a.label} style={{
              padding: '13px', borderRadius: 13, cursor: 'pointer',
              background: isDark ? `${a.color}12` : 'rgba(255,255,255,0.65)',
              border: `1px solid ${a.color}28`,
              color: a.color, fontSize: 12, fontWeight: 700,
              backdropFilter: 'blur(10px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            }}>
              <span style={{ fontSize: 16 }}>{a.icon}</span> {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
