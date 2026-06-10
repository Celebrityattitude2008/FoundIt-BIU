import { getTheme, glassCard, pinkGlow, cyanGlow, PINK, CYAN, FONT } from '../shared';
import { ThemeToggle } from '../ThemeToggle';

export function OnboardingScreen({ isDark }: { isDark: boolean }) {
  const c = getTheme(isDark);
  return (
    <div style={{
      width: 390, height: 844, position: 'relative', overflow: 'hidden',
      background: c.bg, fontFamily: FONT,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    }}>
      {/* Ambient orbs */}
      <div style={{
        position: 'absolute', top: -90, left: -90, width: 320, height: 320, borderRadius: '50%',
        background: `radial-gradient(circle, rgba(255,77,109,${isDark ? 0.22 : 0.12}) 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: -60, right: -60, width: 260, height: 260, borderRadius: '50%',
        background: `radial-gradient(circle, rgba(0,245,255,${isDark ? 0.16 : 0.1}) 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: '40%', right: -80, width: 200, height: 200, borderRadius: '50%',
        background: `radial-gradient(circle, rgba(180,100,255,${isDark ? 0.12 : 0.07}) 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Theme toggle */}
      <div style={{ position: 'absolute', top: 56, right: 20 }}>
        <ThemeToggle c={c} />
      </div>

      {/* Status bar hint */}
      <div style={{ position: 'absolute', top: 16, left: 24, right: 80, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: c.subtext, fontSize: 13, fontWeight: 700 }}>9:41</span>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <span style={{ color: c.subtext, fontSize: 11 }}>●●●</span>
          <span style={{ color: c.subtext, fontSize: 11 }}>WiFi</span>
          <span style={{ color: c.subtext, fontSize: 11 }}>🔋</span>
        </div>
      </div>

      {/* Main glass card */}
      <div style={{
        ...glassCard(c, { padding: '40px 32px 32px', width: 330 }),
        textAlign: 'center',
        boxShadow: isDark
          ? `0 8px 40px rgba(0,0,0,0.5), ${pinkGlow(0.4)}`
          : '0 8px 40px rgba(0,0,0,0.1)',
      }}>
        {/* Logo glow */}
        <div style={{
          fontSize: 64, marginBottom: 16,
          filter: `drop-shadow(0 0 20px rgba(255,77,109,0.6)) drop-shadow(0 0 40px rgba(255,77,109,0.3))`,
          display: 'inline-block',
        }}>🔍</div>

        {/* Title */}
        <h1 style={{
          color: c.text, fontSize: 34, fontWeight: 900, margin: '0 0 6px',
          letterSpacing: -1.2, lineHeight: 1.1,
        }}>
          Found<span style={{ color: PINK }}>It</span> BIU
        </h1>

        {/* Subtitle */}
        <p style={{
          color: c.subtext, fontSize: 14, margin: '0 0 28px',
          lineHeight: 1.65, fontWeight: 400,
        }}>
          Lost something? Found something?<br />
          <span style={{ color: c.text, fontWeight: 600 }}>Let's match you.</span>
        </p>

        {/* Divider */}
        <div style={{ height: 1, background: c.cardBorder, marginBottom: 20 }} />

        {/* Google Sign In */}
        <button style={{
          width: '100%', padding: '14px 20px', borderRadius: 14, cursor: 'pointer',
          background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.85)',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'}`,
          backdropFilter: 'blur(10px)',
          color: c.text, fontSize: 14, fontWeight: 600,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          marginBottom: 10,
          boxShadow: isDark ? 'none' : '0 2px 12px rgba(0,0,0,0.08)',
        }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
            <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
            <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
            <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
          </svg>
          Sign in with Google
        </button>

        {/* Get Started */}
        <button style={{
          width: '100%', padding: '14px 20px', borderRadius: 14, border: 'none', cursor: 'pointer',
          background: `linear-gradient(135deg, ${PINK} 0%, #e0334f 100%)`,
          color: 'white', fontSize: 14, fontWeight: 700,
          boxShadow: `0 4px 20px rgba(255,77,109,0.45)`,
          letterSpacing: 0.2,
        }}>
          Get Started →
        </button>

        {/* Terms */}
        <p style={{ color: c.dimtext, fontSize: 11, margin: '14px 0 0', lineHeight: 1.5 }}>
          By continuing you agree to our <span style={{ color: CYAN }}>Terms</span> &{' '}
          <span style={{ color: CYAN }}>Privacy Policy</span>
        </p>
      </div>

      {/* Campus badge */}
      <div style={{
        marginTop: 24, display: 'flex', alignItems: 'center', gap: 6,
        padding: '6px 14px', borderRadius: 20,
        background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)',
        border: `1px solid ${c.cardBorder}`,
      }}>
        <span style={{ fontSize: 13 }}>🎓</span>
        <span style={{ color: c.dimtext, fontSize: 11, fontWeight: 700, letterSpacing: 0.8 }}>
          BENSON IDAHOSA UNIVERSITY
        </span>
      </div>
    </div>
  );
}
