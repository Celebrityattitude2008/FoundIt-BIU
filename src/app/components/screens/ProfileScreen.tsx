import { getTheme, glassCard, pinkGlow, PINK, CYAN, YELLOW, GREEN, FONT } from '../shared';
import { ThemeToggle } from '../ThemeToggle';

const SETTINGS = [
  { icon: '🔔', label: 'Notifications', type: 'toggle' as const, value: true },
  { icon: '🎨', label: 'Theme', type: 'theme-select' as const, value: 'Auto' },
  { icon: '✏️', label: 'Edit Profile', type: 'arrow' as const },
  { icon: '🔒', label: 'Privacy & Security', type: 'arrow' as const },
  { icon: '❓', label: 'Help & Support', type: 'arrow' as const },
];

export function ProfileScreen({ isDark }: { isDark: boolean }) {
  const c = getTheme(isDark);
  return (
    <div style={{
      width: 390, height: 844, position: 'relative', overflow: 'hidden',
      background: c.bg, fontFamily: FONT,
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Avatar ambient glow */}
      <div style={{
        position: 'absolute', top: 120, left: '50%', transform: 'translateX(-50%)',
        width: 200, height: 200, borderRadius: '50%',
        background: `radial-gradient(circle, rgba(255,77,109,${isDark ? 0.18 : 0.1}) 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{
        padding: '50px 20px 14px',
        background: c.headerBg, borderBottom: `1px solid ${c.headerBorder}`,
        backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0,
      }}>
        <h2 style={{ color: c.text, fontSize: 20, fontWeight: 900, margin: 0, letterSpacing: -0.4 }}>Profile</h2>
        <ThemeToggle c={c} />
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 13, overflowY: 'hidden' }}>

        {/* Avatar card */}
        <div style={{
          ...glassCard(c, { padding: '22px 20px' }),
          textAlign: 'center',
          boxShadow: isDark ? pinkGlow(0.6) : '0 4px 24px rgba(255,77,109,0.14)',
        }}>
          {/* Avatar with online badge */}
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: 12 }}>
            <div style={{
              width: 76, height: 76, borderRadius: 26,
              background: 'linear-gradient(135deg, rgba(255,77,109,0.55) 0%, rgba(120,0,200,0.45) 100%)',
              border: `3px solid rgba(255,77,109,${isDark ? 0.55 : 0.35})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36,
              boxShadow: `0 0 24px rgba(255,77,109,${isDark ? 0.45 : 0.25})`,
            }}>👨🏿‍🎓</div>
            <div style={{
              position: 'absolute', bottom: -3, right: -3,
              width: 22, height: 22, borderRadius: 11,
              background: GREEN, border: `2.5px solid ${isDark ? '#0f0c20' : '#fff5f8'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10,
              boxShadow: `0 0 8px ${GREEN}80`,
            }}>✓</div>
          </div>

          <h3 style={{ color: c.text, fontSize: 20, fontWeight: 900, margin: '0 0 3px', letterSpacing: -0.4 }}>John Doe</h3>
          <div style={{ color: c.subtext, fontSize: 12, fontWeight: 600, marginBottom: 3 }}>BIU/23/1234</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, marginBottom: 12 }}>
            <span style={{ fontSize: 12 }}>🏠</span>
            <span style={{ color: c.dimtext, fontSize: 12 }}>Aurora Boys Hostel, Room 205</span>
          </div>

          {/* Reputation badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '6px 14px', borderRadius: 20,
            background: isDark ? 'rgba(255,217,61,0.12)' : 'rgba(255,217,61,0.1)',
            border: `1px solid rgba(255,217,61,0.3)`,
            marginBottom: 14,
          }}>
            <span style={{ fontSize: 15 }}>🏆</span>
            <span style={{ color: YELLOW, fontSize: 12, fontWeight: 700 }}>Returned 8 items</span>
          </div>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: 0, borderTop: `1px solid ${c.divider}`, paddingTop: 12 }}>
            {[
              { label: 'Lost', value: '3', color: PINK },
              { label: 'Found', value: '5', color: CYAN },
              { label: 'Returned', value: '2', color: GREEN },
            ].map((s, i) => (
              <div key={s.label} style={{
                flex: 1, textAlign: 'center',
                borderRight: i < 2 ? `1px solid ${c.divider}` : 'none',
              }}>
                <div style={{ color: s.color, fontSize: 22, fontWeight: 900, lineHeight: 1 }}>{s.value}</div>
                <div style={{ color: c.dimtext, fontSize: 11, marginTop: 2, fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Settings list */}
        <div style={glassCard(c, { padding: '4px 0', overflow: 'hidden' })}>
          {SETTINGS.map((item, i) => (
            <div key={item.label} style={{
              display: 'flex', alignItems: 'center', gap: 11,
              padding: '13px 15px',
              borderBottom: i < SETTINGS.length - 1 ? `1px solid ${c.divider}` : 'none',
              cursor: 'pointer',
            }}>
              <div style={{
                width: 34, height: 34, borderRadius: 10, flexShrink: 0,
                background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
                border: `1px solid ${c.cardBorder}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
              }}>{item.icon}</div>
              <span style={{ color: c.text, fontSize: 14, fontWeight: 600, flex: 1 }}>{item.label}</span>

              {item.type === 'toggle' && (
                <div style={{
                  width: 44, height: 24, borderRadius: 12, position: 'relative', cursor: 'pointer',
                  background: item.value ? GREEN : (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'),
                  boxShadow: item.value ? `0 0 8px ${GREEN}60` : 'none',
                  transition: 'background 0.2s',
                }}>
                  <div style={{
                    width: 20, height: 20, borderRadius: 10, background: 'white',
                    position: 'absolute', top: 2, left: item.value ? 22 : 2,
                    transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.25)',
                  }} />
                </div>
              )}

              {item.type === 'theme-select' && (
                <div style={{ display: 'flex', gap: 4 }}>
                  {['Auto', 'Dark', 'Light'].map((opt) => (
                    <span key={opt} style={{
                      padding: '3px 8px', borderRadius: 7, fontSize: 10, fontWeight: 700, cursor: 'pointer',
                      background: opt === item.value
                        ? (isDark ? 'rgba(0,245,255,0.18)' : 'rgba(0,245,255,0.12)')
                        : (isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'),
                      color: opt === item.value ? CYAN : c.dimtext,
                      border: `1px solid ${opt === item.value ? 'rgba(0,245,255,0.3)' : 'transparent'}`,
                    }}>{opt}</span>
                  ))}
                </div>
              )}

              {item.type === 'arrow' && (
                <span style={{ color: c.dimtext, fontSize: 18, lineHeight: 1 }}>›</span>
              )}
            </div>
          ))}
        </div>

        {/* Sign out */}
        <button style={{
          width: '100%', padding: '13px', borderRadius: 14, cursor: 'pointer',
          background: isDark ? 'rgba(255,59,48,0.1)' : 'rgba(255,59,48,0.07)',
          border: `1px solid rgba(255,59,48,0.22)`,
          color: '#ff3b30', fontSize: 14, fontWeight: 700,
          backdropFilter: 'blur(10px)',
        }}>
          Sign Out
        </button>
      </div>

      {/* Bottom Nav */}
      <div style={{
        background: c.navBg, borderTop: `1px solid ${c.navBorder}`,
        backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
        display: 'flex', padding: '10px 0 26px', flexShrink: 0,
      }}>
        {[
          { icon: '🏠', label: 'Home', id: 'home', color: PINK },
          { icon: '⚡', label: 'Matches', id: 'matches', color: YELLOW },
          { icon: '👤', label: 'Profile', id: 'profile', color: PINK },
        ].map((item) => (
          <div key={item.id} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, cursor: 'pointer' }}>
            <span style={{ fontSize: 22, opacity: item.id === 'profile' ? 1 : 0.38 }}>{item.icon}</span>
            <span style={{
              fontSize: 10, fontWeight: item.id === 'profile' ? 700 : 500,
              color: item.id === 'profile' ? PINK : c.dimtext,
            }}>{item.label}</span>
            {item.id === 'profile' && (
              <div style={{ width: 18, height: 3, borderRadius: 2, background: PINK, boxShadow: `0 0 6px ${PINK}` }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
