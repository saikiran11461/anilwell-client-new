import React, { createContext, useContext } from 'react';
import { colors, themes } from '../constants/colors';

// Create Theme Context
const ThemeContext = createContext();

// Theme Provider Component
export const ThemeProvider = ({ children, theme = 'light' }) => {
  const currentTheme = themes[theme] || themes.light;
  
  const themeValue = {
    colors,
    themes,
    currentTheme,
    theme,
  };

  return (
    <ThemeContext.Provider value={themeValue}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to use theme
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Custom hook to use colors directly
export const useColors = () => {
  const { colors } = useTheme();
  return colors;
};

export default ThemeContext;
