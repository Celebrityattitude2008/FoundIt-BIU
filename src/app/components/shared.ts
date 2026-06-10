import type { CSSProperties } from 'react';

export const PINK = '#ff4d6d';
export const CYAN = '#00f5ff';
export const YELLOW = '#ffd93d';
export const GREEN = '#30d158';
export const ORANGE = '#ff9500';

export interface ThemeColors {
  bg: string;
  text: string;
  subtext: string;
  dimtext: string;
  card: string;
  cardBorder: string;
  inputBg: string;
  inputBorder: string;
  navBg: string;
  navBorder: string;
  headerBg: string;
  headerBorder: string;
  divider: string;
  isDark: boolean;
}

export const darkTheme: ThemeColors = {
  bg: 'radial-gradient(ellipse at 15% 15%, rgba(80,20,120,0.28) 0%, transparent 55%), radial-gradient(ellipse at 85% 85%, rgba(20,50,110,0.22) 0%, transparent 55%), radial-gradient(ellipse at 50% 0%, rgba(60,10,100,0.2) 0%, transparent 60%), linear-gradient(150deg, #0f0c20 0%, #0c0a1c 50%, #080812 100%)',
  text: 'rgba(255,255,255,0.95)',
  subtext: 'rgba(255,255,255,0.65)',
  dimtext: 'rgba(255,255,255,0.38)',
  card: 'rgba(255,255,255,0.08)',
  cardBorder: 'rgba(255,255,255,0.14)',
  inputBg: 'rgba(255,255,255,0.06)',
  inputBorder: 'rgba(255,255,255,0.11)',
  navBg: 'rgba(8,6,18,0.95)',
  navBorder: 'rgba(255,255,255,0.09)',
  headerBg: 'rgba(255,255,255,0.05)',
  headerBorder: 'rgba(255,255,255,0.09)',
  divider: 'rgba(255,255,255,0.07)',
  isDark: true,
};

export const lightTheme: ThemeColors = {
  bg: 'linear-gradient(135deg, #fff5f8 0%, #f8f0ff 18%, #eef4ff 36%, #eefff8 54%, #fff8ee 72%, #fff0f7 90%, #f4eeff 100%)',
  text: 'rgba(10,8,24,0.9)',
  subtext: 'rgba(10,8,24,0.55)',
  dimtext: 'rgba(10,8,24,0.35)',
  card: 'rgba(255,255,255,0.68)',
  cardBorder: 'rgba(0,0,0,0.08)',
  inputBg: 'rgba(0,0,0,0.03)',
  inputBorder: 'rgba(0,0,0,0.08)',
  navBg: 'rgba(255,255,255,0.92)',
  navBorder: 'rgba(0,0,0,0.07)',
  headerBg: 'rgba(255,255,255,0.75)',
  headerBorder: 'rgba(0,0,0,0.06)',
  divider: 'rgba(0,0,0,0.05)',
  isDark: false,
};

export function getTheme(isDark: boolean): ThemeColors {
  return isDark ? darkTheme : lightTheme;
}

export function glassCard(c: ThemeColors, extra?: CSSProperties): CSSProperties {
  return {
    background: c.card,
    border: `1px solid ${c.cardBorder}`,
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    borderRadius: 20,
    ...extra,
  };
}

export function pinkGlow(i = 1): string {
  return `0 0 ${30 * i}px rgba(255,77,109,${0.28 * i}), 0 0 ${60 * i}px rgba(255,77,109,${0.13 * i})`;
}

export function cyanGlow(i = 1): string {
  return `0 0 ${30 * i}px rgba(0,245,255,${0.28 * i}), 0 0 ${60 * i}px rgba(0,245,255,${0.13 * i})`;
}

export function yellowGlow(i = 1): string {
  return `0 0 ${30 * i}px rgba(255,217,61,${0.32 * i}), 0 0 ${60 * i}px rgba(255,217,61,${0.18 * i})`;
}

export const FONT = "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif";
