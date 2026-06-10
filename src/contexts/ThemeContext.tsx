import { createContext, useContext, useEffect, useState } from 'react';
import { darkTheme, lightTheme, type ThemeColors } from '@/app/components/shared';

interface ThemeContextType {
  isDark: boolean;
  theme: ThemeColors;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  isDark: true,
  theme: darkTheme,
  toggleTheme: () => {},
});

function getAutoTheme(): boolean {
  const hour = new Date().getHours();
  return hour < 6 || hour >= 18;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('foundit-theme');
    if (saved !== null) return saved === 'dark';
    return getAutoTheme();
  });

  useEffect(() => {
    localStorage.setItem('foundit-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => setIsDark(p => !p);
  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ isDark, theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
