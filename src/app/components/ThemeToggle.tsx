import type { ThemeColors } from './shared';

export function ThemeToggle({ c }: { c: ThemeColors }) {
  const isDark = c.isDark;
  return (
    <div style={{
      width: 58, height: 30, borderRadius: 15, position: 'relative', flexShrink: 0,
      background: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.09)',
      border: `1px solid ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.12)'}`,
      cursor: 'pointer',
    }}>
      <span style={{
        position: 'absolute', left: 7, top: '50%', transform: 'translateY(-50%)',
        fontSize: 13, opacity: isDark ? 0.35 : 1, transition: 'opacity 0.3s',
      }}>☀️</span>
      <span style={{
        position: 'absolute', right: 7, top: '50%', transform: 'translateY(-50%)',
        fontSize: 12, opacity: isDark ? 1 : 0.35, transition: 'opacity 0.3s',
      }}>🌙</span>
      <div style={{
        width: 24, height: 24, borderRadius: 12, position: 'absolute', top: 2,
        left: isDark ? 31 : 2, transition: 'left 0.3s cubic-bezier(0.34,1.56,0.64,1)',
        background: isDark
          ? 'linear-gradient(135deg, rgba(180,150,255,0.5) 0%, rgba(120,80,220,0.4) 100%)'
          : 'white',
        boxShadow: isDark
          ? '0 0 10px rgba(180,150,255,0.5)'
          : '0 2px 8px rgba(0,0,0,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11,
      }}>
        {isDark ? '🌙' : '☀️'}
      </div>
    </div>
  );
}
