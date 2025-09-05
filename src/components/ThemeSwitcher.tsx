import React, { useState, useEffect } from 'react';
import { Palette, Check, Sparkles } from 'lucide-react';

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

interface ThemeSwitcherProps {
  currentTheme: string;
  onThemeChange: (theme: Theme) => void;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ currentTheme, onThemeChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState(currentTheme);

  const handleThemeSelect = (theme: Theme) => {
    setSelectedTheme(theme.id);
    onThemeChange(theme);
    
    // Apply theme to CSS variables
    const root = document.documentElement;
    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-secondary', theme.colors.secondary);
    root.style.setProperty('--color-accent', theme.colors.accent);
    root.style.setProperty('--color-background', theme.colors.background);
    root.style.setProperty('--color-surface', theme.colors.surface);
    root.style.setProperty('--color-text', theme.colors.text);
    root.style.setProperty('--color-text-secondary', theme.colors.textSecondary);
    
    // Store in localStorage
    localStorage.setItem('portfolio-theme', theme.id);
    
    setIsOpen(false);
  };

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) {
      const theme = themes.find(t => t.id === savedTheme);
      if (theme) {
        handleThemeSelect(theme);
      }
    }
  }, []);

  const currentThemeData = themes.find(t => t.id === selectedTheme) || themes[0];

  return (
    <div className="relative">
      {/* Theme Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-xl transition-all duration-300 text-white border border-gray-600 hover:border-gray-500"
        title="Switch Theme"
      >
        <Palette className="w-5 h-5" />
        <span className="hidden sm:inline font-medium">{currentThemeData.name}</span>
        <div 
          className="w-4 h-4 rounded-full border-2 border-gray-400"
          style={{ backgroundColor: currentThemeData.colors.primary }}
        />
      </button>

      {/* Theme Selector Dropdown */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden z-50 w-80">
          {/* Header */}
          <div className="p-4 border-b border-gray-700 bg-gray-800/50">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <h3 className="font-semibold text-white">Choose Your Vibe</h3>
            </div>
            <p className="text-sm text-gray-400 mt-1">Select a theme that matches your style</p>
          </div>

          {/* Theme Options */}
          <div className="p-2 max-h-96 overflow-y-auto">
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => handleThemeSelect(theme)}
                className={`w-full p-4 rounded-xl transition-all duration-300 group relative overflow-hidden ${
                  selectedTheme === theme.id
                    ? 'bg-gray-700 border-2 border-green-400'
                    : 'hover:bg-gray-800 border-2 border-transparent'
                }`}
              >
                {/* Background Preview */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${theme.gradients.primary} opacity-5 group-hover:opacity-10 transition-opacity`}
                />
                
                <div className="relative flex items-center space-x-3">
                  {/* Color Preview */}
                  <div className="flex space-x-1">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.colors.primary }}
                    />
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.colors.secondary }}
                    />
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.colors.accent }}
                    />
                  </div>

                  {/* Theme Info */}
                  <div className="flex-1 text-left">
                    <div className="font-medium text-white flex items-center space-x-2">
                      <span>{theme.name}</span>
                      {selectedTheme === theme.id && (
                        <Check className="w-4 h-4 text-green-400" />
                      )}
                    </div>
                    <div className="text-sm text-gray-400">{theme.description}</div>
                  </div>

                  {/* Gradient Preview */}
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${theme.gradients.primary} shadow-lg`} />
                </div>
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-gray-700 bg-gray-800/30">
            <p className="text-xs text-gray-400 text-center">
              Theme preference is saved automatically
            </p>
          </div>
        </div>
      )}

      {/* Click outside to close */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export { themes };
