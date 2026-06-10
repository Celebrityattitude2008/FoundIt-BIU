import { getTheme, glassCard, PINK, CYAN, YELLOW, FONT } from '../shared';
import { ThemeToggle } from '../ThemeToggle';

const FEED_ITEMS = [
  { id: 1, type: 'lost' as const, emoji: '🔌', title: 'Black Oraimo Charger', desc: '65W, USB-C, black cable', location: 'Aurora Boys Hostel 3F', time: '2h ago', days: 29, hours: 4 },
  { id: 2, type: 'found' as const, emoji: '🪪', title: 'BIU Student ID Card', desc: 'Matric No. BIU/23/5567', location: 'Legacy Campus Library', time: '4h ago', days: 27, hours: 20 },
  { id: 3, type: 'lost' as const, emoji: '🗝️', title: 'Room Keys — 3 Bunch', desc: 'Blue keychain, 3 keys', location: 'Zenith Boys Hostel', time: '1d ago', days: 28, hours: 12 },
  { id: 4, type: 'found' as const, emoji: '👜', title: 'Brown Leather Wallet', desc: '₦2,400 + 2 ATM cards inside', location: 'Heritage Campus Cafeteria', time: '6h ago', days: 23, hours: 8 },
  { id: 5, type: 'lost' as const, emoji: '📱', title: 'Tecno Spark 10 Pro', desc: 'Blue colour, cracked screen protector', location: 'Nova Boys Common Room', time: '3h ago', days: 26, hours: 18 },
];

const FILTERS = ['All', 'Lost', 'Found', 'Category'];

export function LiveFeedScreen({ isDark }: { isDark: boolean }) {
  const c = getTheme(isDark);
  return (
    <div style={{
      width: 390, height: 844, position: 'relative', overflow: 'hidden',
      background: c.bg, fontFamily: FONT,
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Ambient */}
      <div style={{ position: 'absolute', top: -40, left: -60, width: 220, height: 220, borderRadius: '50%', background: `radial-gradient(circle, rgba(0,245,255,${isDark ? 0.08 : 0.05}) 0%, transparent 70%)`, pointerEvents: 'none' }} />

      {/* Header */}
      <div style={{
        padding: '50px 20px 12px',
        background: c.headerBg, borderBottom: `1px solid ${c.headerBorder}`,
        backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div>
            <h2 style={{ color: c.text, fontSize: 20, fontWeight: 900, margin: 0, letterSpacing: -0.5 }}>Live Feed</h2>
            <p style={{ color: c.dimtext, fontSize: 11, margin: '2px 0 0', fontWeight: 500 }}>
              <span style={{ color: CYAN, fontWeight: 700 }}>23</span> active items · Aurora Campus
            </p>
          </div>
          <ThemeToggle c={c} />
        </div>

        {/* Filter bar */}
        <div style={{ display: 'flex', gap: 7 }}>
          {FILTERS.map((f, i) => {
            const filterColor = f === 'Lost' ? PINK : f === 'Found' ? CYAN : 'default';
            const isActive = i === 0;
            return (
              <button key={f} style={{
                padding: '6px 13px', borderRadius: 20, border: 'none', cursor: 'pointer',
                fontSize: 11, fontWeight: 700, letterSpacing: 0.2,
                background: isActive
                  ? (filterColor === 'default' ? (isDark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.12)') : filterColor)
                  : (isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'),
                color: isActive
                  ? (filterColor === 'default' ? c.text : 'white')
                  : c.subtext,
                border: `1px solid ${isActive ? 'transparent' : c.cardBorder}`,
              }}>{f}</button>
            );
          })}
          <button style={{
            marginLeft: 'auto', padding: '6px 10px', borderRadius: 10,
            background: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.04)',
            border: `1px solid ${c.cardBorder}`, cursor: 'pointer',
            color: c.subtext, fontSize: 13,
          }}>⊞</button>
        </div>
      </div>

      {/* Feed */}
      <div style={{ flex: 1, padding: '12px 18px', display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'hidden' }}>
        {FEED_ITEMS.map((item) => {
          const color = item.type === 'lost' ? PINK : CYAN;
          return (
            <div key={item.id} style={{
              ...glassCard(c, { padding: '12px 14px' }),
              display: 'flex', gap: 11, alignItems: 'flex-start',
              boxShadow: isDark ? `0 0 20px ${color}18` : `0 2px 12px ${color}10`,
              border: `1px solid ${color}${isDark ? '30' : '18'}`,
              cursor: 'pointer',
            }}>
              {/* Icon */}
              <div style={{
                width: 52, height: 52, borderRadius: 13, flexShrink: 0,
                background: `linear-gradient(135deg, ${color}28 0%, ${color}10 100%)`,
                border: `1px solid ${color}38`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26,
              }}>{item.emoji}</div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 3 }}>
                  <span style={{
                    padding: '2px 7px', borderRadius: 5, fontSize: 9, fontWeight: 900,
                    background: `${color}22`, color: color,
                    textTransform: 'uppercase', letterSpacing: 0.7,
                  }}>{item.type}</span>
                  <span style={{ color: c.dimtext, fontSize: 10 }}>{item.time}</span>
                </div>
                <div style={{ color: c.text, fontSize: 13, fontWeight: 700, marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</div>
                <div style={{ color: c.subtext, fontSize: 11, marginBottom: 3 }}>{item.desc}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <span style={{ fontSize: 10 }}>📍</span>
                  <span style={{ color: c.dimtext, fontSize: 10, fontWeight: 500 }}>{item.location}</span>
                </div>
              </div>

              {/* Expiry */}
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ color: c.dimtext, fontSize: 9, fontWeight: 700, letterSpacing: 0.4, marginBottom: 3 }}>EXPIRES</div>
                <div style={{
                  color: 'white', fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 7,
                  background: color, boxShadow: `0 2px 8px ${color}50`,
                }}>{item.days}d {item.hours}h</div>
                <div style={{ color: c.dimtext, fontSize: 10, marginTop: 8, cursor: 'pointer' }}>⋯</div>
              </div>
            </div>
          );
        })}

        <div style={{ textAlign: 'center', padding: '4px 0' }}>
          <span style={{ color: c.dimtext, fontSize: 11, fontWeight: 500 }}>↓ 18 more items</span>
        </div>
      </div>
    </div>
  );
}
