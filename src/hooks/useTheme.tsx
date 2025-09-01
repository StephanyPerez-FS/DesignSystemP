import React, { createContext, useContext, useMemo, useState } from 'react';
import { Appearance } from 'react-native';

type ThemeMode = 'light' | 'dark';

type ThemeContextValue = {
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const sys = Appearance.getColorScheme();
  const [theme, setTheme] = useState<ThemeMode>(sys === 'dark' ? 'dark' : 'light');
  const toggle = () => setTheme(t => (t === 'light' ? 'dark' : 'light'));
  const value = useMemo(() => ({ theme, setTheme, toggle }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useThemeDsp = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useThemeDsp must be used within ThemeProvider');
  return ctx;
};
