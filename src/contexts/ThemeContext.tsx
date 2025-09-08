import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';

export interface Theme {
  id: string;
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
  };
  gradients: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

const themes: Theme[] = [
  {
    id: 'cyber-green',
    name: 'Cyber Green',
    description: 'Classic hacker aesthetic with vibrant green',
    colors: {
      primary: '#10b981',
      secondary: '#059669',
      accent: '#34d399',
      background: '#111827',
      surface: '#1f2937',
      text: '#ffffff',
      textSecondary: '#9ca3af',
    },
    gradients: {
      primary: 'from-emerald-500 to-green-600',
      secondary: 'from-green-400 to-emerald-500',
      accent: 'from-green-300 to-emerald-400',
    }
  },
  {
    id: 'neon-purple',
    name: 'Neon Purple',
    description: 'Futuristic purple with electric vibes',
    colors: {
      primary: '#8b5cf6',
      secondary: '#7c3aed',
      accent: '#a78bfa',
      background: '#0f0f23',
      surface: '#1e1b3c',
      text: '#ffffff',
      textSecondary: '#a8a29e',
    },
    gradients: {
      primary: 'from-purple-500 to-violet-600',
      secondary: 'from-violet-400 to-purple-500',
      accent: 'from-purple-300 to-violet-400',
    }
  },
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    description: 'Deep ocean blues with cyan highlights',
    colors: {
      primary: '#0ea5e9',
      secondary: '#0284c7',
      accent: '#38bdf8',
      background: '#0c1426',
      surface: '#1e293b',
      text: '#ffffff',
      textSecondary: '#94a3b8',
    },
    gradients: {
      primary: 'from-sky-500 to-blue-600',
      secondary: 'from-blue-400 to-sky-500',
      accent: 'from-sky-300 to-blue-400',
    }
  },
  {
    id: 'sunset-orange',
    name: 'Sunset Orange',
    description: 'Warm sunset with orange and red tones',
    colors: {
      primary: '#f97316',
      secondary: '#ea580c',
      accent: '#fb923c',
      background: '#1a0f0a',
      surface: '#2d1b16',
      text: '#ffffff',
      textSecondary: '#a8a29e',
    },
    gradients: {
      primary: 'from-orange-500 to-red-600',
      secondary: 'from-red-400 to-orange-500',
      accent: 'from-orange-300 to-red-400',
    }
  },
  {
    id: 'rose-gold',
    name: 'Rose Gold',
    description: 'Elegant pink and gold combination',
    colors: {
      primary: '#f43f5e',
      secondary: '#e11d48',
      accent: '#fb7185',
      background: '#1f0a13',
      surface: '#2d1b21',
      text: '#ffffff',
      textSecondary: '#a8a29e',
    },
    gradients: {
      primary: 'from-rose-500 to-pink-600',
      secondary: 'from-pink-400 to-rose-500',
      accent: 'from-rose-300 to-pink-400',
    }
  },
];

interface ThemeContextType {
  currentTheme: Theme;
  themes: Theme[];
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState<Theme>(themes[0]);

  // Apply theme to CSS variables
  const applyTheme = (theme: Theme) => {
    const root = document.documentElement;
    
    // Apply CSS custom properties
    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-secondary', theme.colors.secondary);
    root.style.setProperty('--color-accent', theme.colors.accent);
    root.style.setProperty('--color-background', theme.colors.background);
    root.style.setProperty('--color-surface', theme.colors.surface);
    root.style.setProperty('--color-text', theme.colors.text);
    root.style.setProperty('--color-text-secondary', theme.colors.textSecondary);

    // Update Tailwind CSS classes dynamically
    root.className = `theme-${theme.id}`;
    
    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme.colors.primary);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'theme-color';
      meta.content = theme.colors.primary;
      document.head.appendChild(meta);
    }
  };

  const setTheme = (theme: Theme) => {
    setCurrentTheme(theme);
    applyTheme(theme);
    localStorage.setItem('portfolio-theme', theme.id);
  };

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedThemeId = localStorage.getItem('portfolio-theme');
    if (savedThemeId) {
      const theme = themes.find(t => t.id === savedThemeId);
      if (theme) {
        setCurrentTheme(theme);
        applyTheme(theme);
        return;
      }
    }
    // Apply default theme
    applyTheme(currentTheme);
  }, []);

  const contextValue = useMemo(() => ({
    currentTheme,
    themes,
    setTheme
  }), [currentTheme]);

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export { themes };
