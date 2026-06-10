import { getTheme, glassCard, PINK, CYAN, YELLOW, FONT } from '../shared';
import { ThemeToggle } from '../ThemeToggle';

const CATEGORIES = ['Charger', 'ID Card', 'Keys', 'Clothes', 'Wallet'];
const CATEGORY_ICONS: Record<string, string> = {
  Charger: '🔌', 'ID Card': '🪪', Keys: '🗝️', Clothes: '👕', Wallet: '👜',
};

export function ReportFormScreen({ isDark }: { isDark: boolean }) {
  const c = getTheme(isDark);
  return (
    <div style={{
      width: 390, height: 844, position: 'relative', overflow: 'hidden',
      background: c.bg, fontFamily: FONT,
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Ambient */}
      <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,77,109,${isDark ? 0.15 : 0.08}) 0%, transparent 70%)`, pointerEvents: 'none' }} />

      {/* Header */}
      <div style={{
        padding: '50px 20px 14px',
        background: c.headerBg, borderBottom: `1px solid ${c.headerBorder}`,
        backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0,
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
            <h2 style={{ color: c.text, fontSize: 17, fontWeight: 800, margin: 0, letterSpacing: -0.3 }}>
              Report <span style={{ color: PINK }}>Lost</span> Item
            </h2>
            <p style={{ color: c.dimtext, fontSize: 11, margin: 0, fontWeight: 500 }}>Fill details · Admin approval req.</p>
          </div>
        </div>
        <ThemeToggle c={c} />
      </div>

      {/* Scrollable form area */}
      <div style={{ flex: 1, padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 11, overflowY: 'hidden' }}>

        {/* Category picker */}
        <div style={glassCard(c, { padding: '13px 15px' })}>
          <label style={{ color: c.dimtext, fontSize: 10, fontWeight: 800, letterSpacing: 0.6 }}>CATEGORY</label>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 5, marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ fontSize: 16 }}>🔌</span>
              <span style={{ color: c.text, fontSize: 14, fontWeight: 700 }}>Charger</span>
            </div>
            <span style={{ color: c.dimtext, fontSize: 11 }}>▼</span>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {CATEGORIES.map((cat, i) => (
              <span key={cat} style={{
                padding: '4px 10px', borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: 'pointer',
                background: i === 0 ? PINK : (isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.05)'),
                color: i === 0 ? 'white' : c.subtext,
                border: `1px solid ${i === 0 ? 'transparent' : c.cardBorder}`,
              }}>
                {CATEGORY_ICONS[cat]} {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Photo upload */}
        <div style={{
          ...glassCard(c, { padding: '13px 15px' }),
          display: 'flex', alignItems: 'center', gap: 13,
        }}>
          <div style={{
            width: 62, height: 62, borderRadius: 14, flexShrink: 0, cursor: 'pointer',
            background: isDark ? 'rgba(255,77,109,0.1)' : 'rgba(255,77,109,0.07)',
            border: `2px dashed rgba(255,77,109,0.4)`,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2,
          }}>
            <span style={{ fontSize: 22 }}>📷</span>
            <span style={{ color: PINK, fontSize: 8, fontWeight: 700 }}>ADD</span>
          </div>
          <div>
            <div style={{ color: c.text, fontSize: 13, fontWeight: 700 }}>Add 1 photo</div>
            <div style={{ color: c.subtext, fontSize: 11, marginTop: 1 }}>JPG, PNG · max 5MB</div>
            <div style={{ color: PINK, fontSize: 11, fontWeight: 600, marginTop: 4, cursor: 'pointer' }}>Tap to upload →</div>
          </div>
          <div style={{ marginLeft: 'auto', background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)', padding: '4px 8px', borderRadius: 8 }}>
            <span style={{ color: c.dimtext, fontSize: 11 }}>0/1</span>
          </div>
        </div>

        {/* Description */}
        <div style={glassCard(c, { padding: '13px 15px' })}>
          <label style={{ color: c.dimtext, fontSize: 10, fontWeight: 800, letterSpacing: 0.6 }}>DESCRIPTION</label>
          <div style={{
            marginTop: 6, color: c.subtext, fontSize: 13, lineHeight: 1.55,
            paddingBottom: 6, borderBottom: `1px solid ${c.inputBorder}`,
            minHeight: 36,
          }}>
            Black Oraimo 65W charger, lost during Thursday evening class in Block C...
          </div>
          <div style={{ color: c.dimtext, fontSize: 10, marginTop: 4, textAlign: 'right' }}>43/200</div>
        </div>

        {/* Location */}
        <div style={{
          ...glassCard(c, { padding: '13px 15px' }),
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: `rgba(0,245,255,${isDark ? 0.12 : 0.08})`,
            border: `1px solid rgba(0,245,255,0.25)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
          }}>📍</div>
          <div style={{ flex: 1 }}>
            <label style={{ color: c.dimtext, fontSize: 10, fontWeight: 800, letterSpacing: 0.6 }}>LAST SEEN LOCATION</label>
            <div style={{ color: c.text, fontSize: 13, fontWeight: 700, marginTop: 2 }}>Bathroom 3F, Aurora Boys Hostel</div>
          </div>
          <span style={{ color: CYAN, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Edit</span>
        </div>

        {/* Bounty */}
        <div style={{
          ...glassCard(c, { padding: '13px 15px' }),
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: `rgba(255,217,61,${isDark ? 0.15 : 0.1})`,
            border: `1px solid rgba(255,217,61,0.3)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
          }}>💰</div>
          <div style={{ flex: 1 }}>
            <label style={{ color: c.dimtext, fontSize: 10, fontWeight: 800, letterSpacing: 0.6 }}>REWARD (OPTIONAL)</label>
            <div style={{ color: YELLOW, fontSize: 16, fontWeight: 800, marginTop: 2 }}>₦500</div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {['−', '+'].map((btn) => (
              <div key={btn} style={{
                width: 28, height: 28, borderRadius: 8, cursor: 'pointer',
                background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
                border: `1px solid ${c.cardBorder}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: c.subtext, fontSize: 16, fontWeight: 700,
              }}>{btn}</div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button style={{
          width: '100%', padding: '14px', borderRadius: 15, border: 'none', cursor: 'pointer',
          background: `linear-gradient(135deg, ${PINK} 0%, #e0334f 100%)`,
          color: 'white', fontSize: 14, fontWeight: 700,
          boxShadow: `0 4px 20px rgba(255,77,109,0.42)`,
          letterSpacing: 0.2,
        }}>
          Submit for Approval
        </button>

        {/* Pending timer */}
        <div style={{
          ...glassCard(c, {
            padding: '11px 14px',
            background: isDark ? 'rgba(255,149,0,0.1)' : 'rgba(255,149,0,0.07)',
            border: `1px solid rgba(255,149,0,${isDark ? 0.28 : 0.18})`,
          }),
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <span style={{ fontSize: 18 }}>⏱️</span>
          <div style={{ flex: 1 }}>
            <div style={{ color: '#ff9500', fontSize: 12, fontWeight: 700 }}>Pending admin approval</div>
            <div style={{ color: c.subtext, fontSize: 11, marginTop: 1 }}>Submitted 10 min ago · 2h left</div>
          </div>
          <div style={{
            background: 'rgba(255,149,0,0.2)', padding: '4px 10px', borderRadius: 9,
            border: '1px solid rgba(255,149,0,0.3)',
          }}>
            <span style={{ color: '#ff9500', fontSize: 12, fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>1:50:22</span>
          </div>
        </div>
      </div>
    </div>
  );
}
