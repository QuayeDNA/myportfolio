// Color Tokens for Cyberpunk/Futuristic Design System

export const colors = {
  // Primary Colors
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
    950: '#082f49',
  },

  // Secondary Colors (Purple/Cyan)
  secondary: {
    50: '#faf5ff',
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#a855f7',
    600: '#9333ea',
    700: '#7c3aed',
    800: '#6b21a8',
    900: '#581c87',
    950: '#3b0764',
  },

  // Accent Colors (Neon Green)
  accent: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
    950: '#052e16',
  },

  // Neutral Colors (Slate/Gray)
  neutral: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617',
  },

  // Status Colors
  status: {
    success: {
      50: '#f0fdf4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#22c55e',
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d',
    },
    warning: {
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#f59e0b',
      600: '#d97706',
      700: '#b45309',
      800: '#92400e',
      900: '#78350f',
    },
    error: {
      50: '#fef2f2',
      100: '#fee2e2',
      200: '#fecaca',
      300: '#fca5a5',
      400: '#f87171',
      500: '#ef4444',
      600: '#dc2626',
      700: '#b91c1c',
      800: '#991b1b',
      900: '#7f1d1d',
    },
    info: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a',
    },
  },

  // Cyberpunk Specific Colors
  cyberpunk: {
    neon: {
      cyan: '#06b6d4',
      purple: '#8b5cf6',
      green: '#10b981',
      orange: '#f97316',
      red: '#ef4444',
      yellow: '#eab308',
      pink: '#ec4899',
      blue: '#3b82f6',
    },
    glow: {
      cyan: 'rgba(6, 182, 212, 0.6)',
      purple: 'rgba(139, 92, 246, 0.6)',
      green: 'rgba(16, 185, 129, 0.6)',
      orange: 'rgba(249, 115, 22, 0.6)',
      red: 'rgba(239, 68, 68, 0.6)',
    },
    background: {
      primary: '#0f172a',
      secondary: '#1e293b',
      tertiary: '#334155',
      glass: 'rgba(30, 41, 59, 0.8)',
      overlay: 'rgba(15, 23, 42, 0.95)',
    },
    text: {
      primary: '#ffffff',
      secondary: '#e2e8f0',
      tertiary: '#94a3b8',
      muted: '#64748b',
      accent: '#06b6d4',
    },
  },
} as const;

// Color Utility Functions
export const getColor = (colorPath: string) => {
  const path = colorPath.split('.');
  let current: any = colors;
  
  for (const key of path) {
    if (current[key] === undefined) {
      console.warn(`Color path "${colorPath}" not found`);
      return '#000000';
    }
    current = current[key];
  }
  
  return current;
};

// Gradient Presets
export const gradients = {
  primary: 'linear-gradient(135deg, #0ea5e9 0%, #7c3aed 100%)',
  secondary: 'linear-gradient(135deg, #7c3aed 0%, #10b981 100%)',
  accent: 'linear-gradient(135deg, #10b981 0%, #f97316 100%)',
  background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
  glass: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%)',
  glow: 'linear-gradient(135deg, rgba(6, 182, 212, 0.3) 0%, rgba(139, 92, 246, 0.3) 100%)',
} as const;

// Zone-specific color schemes
export const zoneColors = {
  command: {
    primary: '#06b6d4',
    secondary: '#0ea5e9',
    gradient: 'from-cyan-500 to-blue-600',
    glow: 'rgba(6, 182, 212, 0.6)',
  },
  development: {
    primary: '#10b981',
    secondary: '#059669',
    gradient: 'from-green-500 to-emerald-600',
    glow: 'rgba(16, 185, 129, 0.6)',
  },
  design: {
    primary: '#8b5cf6',
    secondary: '#a855f7',
    gradient: 'from-purple-500 to-pink-600',
    glow: 'rgba(139, 92, 246, 0.6)',
  },
  gamedev: {
    primary: '#f97316',
    secondary: '#ea580c',
    gradient: 'from-orange-500 to-red-600',
    glow: 'rgba(249, 115, 22, 0.6)',
  },
} as const;

export type ColorToken = typeof colors;
export type GradientToken = typeof gradients;
export type ZoneColorToken = typeof zoneColors; 