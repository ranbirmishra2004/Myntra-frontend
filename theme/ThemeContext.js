import React, { createContext, useState, useEffect } from 'react';
import { Appearance } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lightTheme, darkTheme } from './theme';

// Define a minimal, hardcoded fallback theme to avoid any import issues on startup
const fallbackTheme = {
  primary: '#FFFFFF',
  secondary: '#F5F5F5',
  accent: '#FF3F6C',
  text: '#282C3F',
  textMuted: '#94969F',
  textSecondary: '#535766',
  border: '#EAEAEA',
  card: '#FFFFFF',
};

export const ThemeContext = createContext({
  theme: fallbackTheme,
  toggleTheme: () => {},
  isDarkMode: false,
});

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoadingTheme, setIsLoadingTheme] = useState(true);
  const colorScheme = Appearance.getColorScheme();

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem('theme');
        if (savedTheme === 'dark') {
          setIsDarkMode(true);
        } else if (savedTheme === 'light') {
          setIsDarkMode(false);
        } else {
          setIsDarkMode(colorScheme === 'dark');
        }
      } catch (error) {
        console.error('Error loading theme:', error);
        setIsDarkMode(colorScheme === 'dark');
      } finally {
        setIsLoadingTheme(false);
      }
    };
    loadTheme();
  }, [colorScheme]);

  const theme = isDarkMode ? darkTheme : lightTheme;

  const toggleTheme = async () => {
    const newIsDarkMode = !isDarkMode;
    setIsDarkMode(newIsDarkMode);
    try {
      await AsyncStorage.setItem('theme', newIsDarkMode ? 'dark' : 'light');
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  };

  const contextValue = {
    theme: isLoadingTheme ? fallbackTheme : theme,
    toggleTheme,
    isDarkMode,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};
