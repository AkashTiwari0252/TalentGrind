import React, { createContext, useContext, useState } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => setIsDark(!isDark);

  const theme = {
    isDark,
    background: isDark ? '#0F1115' : '#F8FAFC',
    surface: isDark ? '#171A21' : '#FFFFFF',
    surfaceSecondary: isDark ? '#222732' : '#F1F5F9',
    border: isDark ? '#2B303B' : '#E2E8F0',
    textPrimary: isDark ? '#F5F7FA' : '#0F172A',
    textSecondary: isDark ? '#8A91A6' : '#64748B',
    accent: isDark ? '#22C7A9' : '#14B8A6',
    accentSubtle: isDark ? 'rgba(34, 199, 169, 0.15)' : 'rgba(20, 184, 166, 0.15)',
    danger: isDark ? '#EF4444' : '#EF4444',
    warning: isDark ? '#F59E0B' : '#F59E0B',
    success: isDark ? '#10B981' : '#10B981',
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useAppTheme = () => useContext(ThemeContext);
