import { getTheme, glassCard, pinkGlow, cyanGlow, yellowGlow, PINK, CYAN, YELLOW, FONT } from '../shared';
import { ThemeToggle } from '../ThemeToggle';

function BottomNav({ c, active }: { c: ReturnType<typeof getTheme>; active: string }) {
  const items = [
    { icon: '🏠', label: 'Home', id: 'home', color: PINK },
    { icon: '⚡', label: 'Matches', id: 'matches', color: YELLOW },
    { icon: '👤', label: 'Profile', id: 'profile', color: CYAN },
  ];
  return (
    <div style={{
      background: c.navBg, borderTop: `1px solid ${c.navBorder}`,
      backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
      display: 'flex', padding: '10px 0 26px', flexShrink: 0,
    }}>
      {items.map((item) => (
        <div key={item.id} style={{
          flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, cursor: 'pointer',
        }}>
          <span style={{ fontSize: 22, opacity: item.id === active ? 1 : 0.38 }}>{item.icon}</span>
          <span style={{
            fontSize: 10, fontWeight: item.id === active ? 700 : 500,
            color: item.id === active ? item.color : c.dimtext,
          }}>{item.label}</span>
          {item.id === active && (
            <div style={{ width: 18, height: 3, borderRadius: 2, background: item.color, boxShadow: `0 0 6px ${item.color}` }} />
          )}
        </div>
      ))}
    </div>
  );
}

export function HomeScreen({ isDark }: { isDark: boolean }) {
  const c = getTheme(isDark);
  return (
    <div style={{
      width: 390, height: 844, position: 'relative', overflow: 'hidden',
      background: c.bg, fontFamily: FONT,
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Ambient */}
      <div style={{ position: 'absolute', top: 120, right: -100, width: 300, height: 300, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,77,109,${isDark ? 0.1 : 0.06}) 0%, transparent 70%)`, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 160, left: -80, width: 250, height: 250, borderRadius: '50%', background: `radial-gradient(circle, rgba(0,245,255,${isDark ? 0.08 : 0.05}) 0%, transparent 70%)`, pointerEvents: 'none' }} />

      {/* Header */}
      <div style={{
        padding: '52px 20px 14px',
        background: c.headerBg,
        borderBottom: `1px solid ${c.headerBorder}`,
        backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 22, filter: 'drop-shadow(0 0 8px rgba(255,77,109,0.5))' }}>🔍</span>
            <span style={{ color: c.text, fontWeight: 900, fontSize: 20, letterSpacing: -0.6 }}>
              Found<span style={{ color: PINK }}>It</span> BIU
            </span>
          </div>
          <ThemeToggle c={c} />
        </div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '5px 12px', borderRadius: 20,
          background: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.04)',
          border: `1px solid ${c.cardBorder}`,
          cursor: 'pointer',
        }}>
          <span style={{ fontSize: 13 }}>🏛️</span>
          <span style={{ color: c.subtext, fontSize: 12, fontWeight: 600 }}>Aurora Campus</span>
          <span style={{ color: c.dimtext, fontSize: 10, marginLeft: 2 }}>▼</span>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: '20px 20px', display: 'flex', flexDirection: 'column', gap: 14, overflowY: 'hidden' }}>
        <div>
          <p style={{ color: c.subtext, fontSize: 12, margin: 0, fontWeight: 500 }}>Good morning, John 👋</p>
          <h2 style={{ color: c.text, fontSize: 22, fontWeight: 900, margin: '2px 0 0', letterSpacing: -0.7 }}>What do you need?</h2>
        </div>

        {/* Card: Report Lost */}
        <div style={{
          ...glassCard(c, { padding: '22px 20px', flex: 1 }),
          boxShadow: isDark ? pinkGlow(0.9) : '0 4px 24px rgba(255,77,109,0.18)',
          border: `1px solid rgba(255,77,109,${isDark ? 0.32 : 0.18})`,
          display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer',
          minHeight: 88,
        }}>
          <div style={{
            width: 54, height: 54, borderRadius: 16, flexShrink: 0,
            background: `linear-gradient(135deg, rgba(255,77,109,0.28) 0%, rgba(255,77,109,0.12) 100%)`,
            border: `1px solid rgba(255,77,109,0.38)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26,
            boxShadow: `0 0 16px rgba(255,77,109,0.3)`,
          }}>📤</div>
          <div style={{ flex: 1 }}>
            <div style={{ color: PINK, fontSize: 10, fontWeight: 800, letterSpacing: 0.8, marginBottom: 2 }}>REPORT LOST</div>
            <div style={{ color: c.text, fontSize: 18, fontWeight: 800, letterSpacing: -0.3, lineHeight: 1.2 }}>Lost Item</div>
            <div style={{ color: c.subtext, fontSize: 12, marginTop: 3 }}>Post & let the campus know</div>
          </div>
          <div style={{
            width: 30, height: 30, borderRadius: 10, background: `rgba(255,77,109,0.15)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: PINK, fontSize: 16,
          }}>›</div>
        </div>

        {/* Card: Report Found */}
        <div style={{
          ...glassCard(c, { padding: '22px 20px', flex: 1 }),
          boxShadow: isDark ? cyanGlow(0.9) : '0 4px 24px rgba(0,245,255,0.16)',
          border: `1px solid rgba(0,245,255,${isDark ? 0.28 : 0.16})`,
          display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer',
          minHeight: 88,
        }}>
          <div style={{
            width: 54, height: 54, borderRadius: 16, flexShrink: 0,
            background: `linear-gradient(135deg, rgba(0,245,255,0.22) 0%, rgba(0,245,255,0.09) 100%)`,
            border: `1px solid rgba(0,245,255,0.32)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26,
            boxShadow: `0 0 16px rgba(0,245,255,0.25)`,
          }}>📥</div>
          <div style={{ flex: 1 }}>
            <div style={{ color: CYAN, fontSize: 10, fontWeight: 800, letterSpacing: 0.8, marginBottom: 2 }}>REPORT FOUND</div>
            <div style={{ color: c.text, fontSize: 18, fontWeight: 800, letterSpacing: -0.3, lineHeight: 1.2 }}>Found Item</div>
            <div style={{ color: c.subtext, fontSize: 12, marginTop: 3 }}>Help reunite with its owner</div>
          </div>
          <div style={{
            width: 30, height: 30, borderRadius: 10, background: `rgba(0,245,255,0.12)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: CYAN, fontSize: 16,
          }}>›</div>
        </div>

        {/* Card: Live Matches */}
        <div style={{
          ...glassCard(c, { padding: '22px 20px', flex: 1 }),
          boxShadow: isDark ? yellowGlow(1) : '0 4px 24px rgba(255,217,61,0.2)',
          border: `1px solid rgba(255,217,61,${isDark ? 0.35 : 0.22})`,
          display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer',
          minHeight: 88,
        }}>
          <div style={{
            width: 54, height: 54, borderRadius: 16, flexShrink: 0,
            background: `linear-gradient(135deg, rgba(255,217,61,0.28) 0%, rgba(255,217,61,0.1) 100%)`,
            border: `1px solid rgba(255,217,61,0.4)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26,
            boxShadow: `0 0 16px rgba(255,217,61,0.35)`,
          }}>⚡</div>
          <div style={{ flex: 1 }}>
            <div style={{ color: YELLOW, fontSize: 10, fontWeight: 800, letterSpacing: 0.8, marginBottom: 2 }}>REAL-TIME AI</div>
            <div style={{ color: c.text, fontSize: 18, fontWeight: 800, letterSpacing: -0.3, lineHeight: 1.2 }}>Live Matches</div>
            <div style={{ color: c.subtext, fontSize: 12, marginTop: 3 }}>AI-powered matching engine</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
            <div style={{
              background: '#ff3b30', color: 'white', fontSize: 10, fontWeight: 800,
              padding: '3px 9px', borderRadius: 10,
              boxShadow: '0 0 10px rgba(255,59,48,0.55)',
              animation: 'pulse 2s infinite',
            }}>3 new</div>
            <div style={{
              width: 30, height: 30, borderRadius: 10, background: `rgba(255,217,61,0.15)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: YELLOW, fontSize: 16,
            }}>›</div>
          </div>
        </div>
      </div>

      <BottomNav c={c} active="home" />
    </div>
  );
}
