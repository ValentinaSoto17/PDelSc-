import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';

type Tema = 'light' | 'dark';

interface ThemeContextType {
  tema: Tema;
  toggleTema: () => void;
  colores: any;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const sistemaTema = useColorScheme();
  const [tema, setTema] = useState<Tema>((sistemaTema as Tema) || 'light');

  useEffect(() => {
    if (sistemaTema) {
      setTema(sistemaTema as Tema);
    }
  }, [sistemaTema]);

  const toggleTema = () => {
    setTema((t) => (t === 'light' ? 'dark' : 'light'));
  };

  const colores = {
    light: {
      bg: '#f4f6f8',
      bgCard: '#ffffff',
      bgAlt: '#f9fafb',
      text: '#222222',
      textMuted: '#666666',
      border: '#e0e0e0',
      primary: '#4a6fa5',
      primaryHover: '#3a5a8a',
      error: '#e74c3c',
      success: '#27ae60',
      input: '#ffffff',
    },
    dark: {
      bg: '#12151a',
      bgCard: '#1e232b',
      bgAlt: '#2a3038',
      text: '#eaeef2',
      textMuted: '#9aa4b0',
      border: '#2a3038',
      primary: '#6a8fc5',
      primaryHover: '#8aa9d5',
      error: '#e8564a',
      success: '#3dbb70',
      input: '#2a3038',
    },
  };

  return (
    <ThemeContext.Provider
      value={{
        tema,
        toggleTema,
        colores: colores[tema],
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme debe usarse dentro de ThemeProvider');
  }
  return context;
}