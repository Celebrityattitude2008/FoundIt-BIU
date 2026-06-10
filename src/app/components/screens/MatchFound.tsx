import { getTheme, glassCard, yellowGlow, PINK, CYAN, YELLOW, GREEN, FONT } from '../shared';
import { ThemeToggle } from '../ThemeToggle';

export function MatchFoundScreen({ isDark }: { isDark: boolean }) {
  const c = getTheme(isDark);
  return (
    <div style={{
      width: 390, height: 844, position: 'relative', overflow: 'hidden',
      background: c.bg, fontFamily: FONT,
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Yellow pulse ambient */}
      <div style={{
        position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%, -50%)',
        width: 420, height: 420, borderRadius: '50%',
        background: `radial-gradient(circle, rgba(255,217,61,${isDark ? 0.18 : 0.1}) 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%, -50%)',
        width: 260, height: 260, borderRadius: '50%',
        background: `radial-gradient(circle, rgba(255,217,61,${isDark ? 0.12 : 0.07}) 0%, transparent 70%)`,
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
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10, cursor: 'pointer',
            background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
            border: `1px solid ${c.cardBorder}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: c.subtext, fontSize: 18,
          }}>‹</div>
          <div>
            <h2 style={{ color: c.text, fontSize: 17, fontWeight: 900, margin: 0 }}>Match Found</h2>
            <p style={{ color: c.dimtext, fontSize: 11, margin: 0 }}>Review · confirm · connect</p>
          </div>
        </div>
        <ThemeToggle c={c} />
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 13, overflowY: 'hidden' }}>

        {/* Match card */}
        <div style={{
          ...glassCard(c, { padding: '18px 16px' }),
          boxShadow: isDark ? yellowGlow(1.1) : `0 6px 32px rgba(255,217,61,0.22)`,
          border: `1px solid rgba(255,217,61,${isDark ? 0.42 : 0.26})`,
        }}>
          {/* Title */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 14 }}>
            <span style={{ fontSize: 20, filter: 'drop-shadow(0 0 8px rgba(255,217,61,0.8))' }}>⚡</span>
            <div style={{
              color: YELLOW, fontSize: 16, fontWeight: 900, letterSpacing: 1.5, textTransform: 'uppercase',
              textShadow: isDark ? `0 0 20px rgba(255,217,61,0.6)` : 'none',
            }}>MATCH FOUND!</div>
            <span style={{ fontSize: 20, filter: 'drop-shadow(0 0 8px rgba(255,217,61,0.8))' }}>⚡</span>
          </div>

          {/* Two items side by side */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 14 }}>
            {/* Your report */}
            <div style={{ textAlign: 'center', flex: 1 }}>
              <div style={{
                width: '100%', maxWidth: 108, margin: '0 auto', height: 108, borderRadius: 18,
                background: `linear-gradient(135deg, rgba(255,77,109,0.22) 0%, rgba(255,77,109,0.09) 100%)`,
                border: `2px solid rgba(255,77,109,0.45)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46,
                boxShadow: isDark ? `0 0 22px rgba(255,77,109,0.32)` : `0 4px 16px rgba(255,77,109,0.18)`,
              }}>🔌</div>
              <div style={{ color: PINK, fontSize: 9, fontWeight: 800, marginTop: 5, letterSpacing: 0.5 }}>YOUR REPORT</div>
              <div style={{ color: c.subtext, fontSize: 11, marginTop: 1 }}>Black Oraimo</div>
            </div>

            {/* Connector */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, flexShrink: 0 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 12,
                background: `linear-gradient(135deg, rgba(255,217,61,0.28) 0%, rgba(255,217,61,0.1) 100%)`,
                border: `1px solid rgba(255,217,61,0.45)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: YELLOW, fontSize: 15, fontWeight: 900,
              }}>⟺</div>
              <div style={{
                background: `linear-gradient(135deg, ${YELLOW} 0%, #e6c235 100%)`,
                color: '#1a1000', fontSize: 13, fontWeight: 900,
                padding: '4px 10px', borderRadius: 10,
                boxShadow: `0 2px 12px rgba(255,217,61,0.55)`,
              }}>92%</div>
            </div>

            {/* Found item */}
            <div style={{ textAlign: 'center', flex: 1 }}>
              <div style={{
                width: '100%', maxWidth: 108, margin: '0 auto', height: 108, borderRadius: 18,
                background: `linear-gradient(135deg, rgba(0,245,255,0.2) 0%, rgba(0,245,255,0.08) 100%)`,
                border: `2px solid rgba(0,245,255,0.42)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46,
                boxShadow: isDark ? `0 0 22px rgba(0,245,255,0.28)` : `0 4px 16px rgba(0,245,255,0.16)`,
              }}>🔌</div>
              <div style={{ color: CYAN, fontSize: 9, fontWeight: 800, marginTop: 5, letterSpacing: 0.5 }}>FOUND ITEM</div>
              <div style={{ color: c.subtext, fontSize: 11, marginTop: 1 }}>Aurora Boys 3F</div>
            </div>
          </div>

          {/* Match bar */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
              <span style={{ color: c.subtext, fontSize: 11 }}>Match confidence</span>
              <span style={{ color: YELLOW, fontWeight: 800, fontSize: 11 }}>92% — Very High</span>
            </div>
            <div style={{ height: 6, borderRadius: 3, background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.07)' }}>
              <div style={{
                width: '92%', height: '100%', borderRadius: 3,
                background: `linear-gradient(90deg, ${YELLOW} 0%, #ffb800 100%)`,
                boxShadow: `0 0 8px rgba(255,217,61,0.65)`,
              }} />
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: 9 }}>
            <button style={{
              flex: 1, padding: '12px', borderRadius: 13, border: 'none', cursor: 'pointer',
              background: `linear-gradient(135deg, ${CYAN} 0%, #00d4e0 100%)`,
              color: '#001a20', fontSize: 13, fontWeight: 700,
              boxShadow: `0 4px 16px rgba(0,245,255,0.35)`,
            }}>💬 Open Chat</button>
            <button style={{
              flex: 1, padding: '12px', borderRadius: 13, cursor: 'pointer',
              background: c.card, border: `1px solid ${c.cardBorder}`,
              backdropFilter: 'blur(10px)',
              color: c.subtext, fontSize: 13, fontWeight: 600,
            }}>✕ Not Mine</button>
          </div>
        </div>

        {/* Anonymous chat */}
        <div style={{ ...glassCard(c, { padding: '14px 14px' }), flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ color: c.dimtext, fontSize: 10, fontWeight: 800, letterSpacing: 0.6 }}>ANONYMOUS CHAT</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 6, height: 6, borderRadius: 3, background: GREEN, boxShadow: `0 0 6px ${GREEN}` }} />
              <span style={{ color: GREEN, fontSize: 10, fontWeight: 600 }}>Online</span>
            </div>
          </div>

          {/* Bubbles */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 12 }}>
            {/* Received */}
            <div style={{ display: 'flex', gap: 7, alignItems: 'flex-end' }}>
              <div style={{
                width: 28, height: 28, borderRadius: 14, flexShrink: 0,
                background: `rgba(0,245,255,0.18)`, border: `1px solid rgba(0,245,255,0.3)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13,
              }}>👤</div>
              <div style={{
                background: isDark ? 'rgba(0,245,255,0.1)' : 'rgba(0,245,255,0.07)',
                border: `1px solid rgba(0,245,255,0.2)`,
                borderRadius: '14px 14px 14px 4px', padding: '9px 12px', maxWidth: 210,
              }}>
                <div style={{ color: c.text, fontSize: 12, lineHeight: 1.5 }}>Hi! I found a black charger in room 312. Is this yours? 😊</div>
                <div style={{ color: c.dimtext, fontSize: 9, marginTop: 3 }}>2:34 PM</div>
              </div>
            </div>

            {/* Sent */}
            <div style={{ display: 'flex', gap: 7, alignItems: 'flex-end', flexDirection: 'row-reverse' }}>
              <div style={{
                width: 28, height: 28, borderRadius: 14, flexShrink: 0,
                background: `rgba(255,77,109,0.18)`, border: `1px solid rgba(255,77,109,0.3)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13,
              }}>🙋</div>
              <div style={{
                background: isDark ? 'rgba(255,77,109,0.15)' : 'rgba(255,77,109,0.08)',
                border: `1px solid rgba(255,77,109,0.22)`,
                borderRadius: '14px 14px 4px 14px', padding: '9px 12px', maxWidth: 210,
              }}>
                <div style={{ color: c.text, fontSize: 12, lineHeight: 1.5 }}>Yes! It has a small scratch on the side. Can we meet at the lobby?</div>
                <div style={{ color: c.dimtext, fontSize: 9, marginTop: 3, textAlign: 'right' }}>2:36 PM ✓✓</div>
              </div>
            </div>

            {/* Received 2 */}
            <div style={{ display: 'flex', gap: 7, alignItems: 'flex-end' }}>
              <div style={{
                width: 28, height: 28, borderRadius: 14, flexShrink: 0,
                background: `rgba(0,245,255,0.18)`, border: `1px solid rgba(0,245,255,0.3)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13,
              }}>👤</div>
              <div style={{
                background: isDark ? 'rgba(0,245,255,0.1)' : 'rgba(0,245,255,0.07)',
                border: `1px solid rgba(0,245,255,0.2)`,
                borderRadius: '14px 14px 14px 4px', padding: '9px 12px', maxWidth: 210,
              }}>
                <div style={{ color: c.text, fontSize: 12, lineHeight: 1.5 }}>Sure! I'll be at Aurora lobby in 5 mins 👍</div>
                <div style={{ color: c.dimtext, fontSize: 9, marginTop: 3 }}>2:37 PM</div>
              </div>
            </div>
          </div>

          {/* Mark as returned */}
          <button style={{
            width: '100%', padding: '12px', borderRadius: 13, border: 'none', cursor: 'pointer',
            background: `linear-gradient(135deg, ${GREEN} 0%, #28b04a 100%)`,
            color: 'white', fontSize: 13, fontWeight: 700,
            boxShadow: `0 4px 16px rgba(48,209,88,0.35)`,
          }}>
            ✅ Mark as Returned
          </button>
        </div>
      </div>
    </div>
  );
}
