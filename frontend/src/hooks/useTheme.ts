import { useState, useEffect } from 'react';
import type { Theme } from '../types/theme.ts';

function getInitialTheme(): Theme {
  const saved = localStorage.getItem('chat-theme');
  if (saved === 'light' || saved === 'dark') {
    return saved;
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('chat-theme', theme);
  }, [theme]);
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }
  return { theme, toggleTheme };
}

export default useTheme;
