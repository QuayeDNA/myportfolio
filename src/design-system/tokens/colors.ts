// Professional Color System for David Quaye Portfolio
export const colors = {
  // Primary Brand Colors
  primary: {
    50: '#eff6ff',    // Very light blue
    100: '#dbeafe',   // Light blue
    200: '#bfdbfe',   // Medium light blue
    300: '#93c5fd',   // Medium blue
    400: '#60a5fa',   // Medium dark blue
    500: '#3b82f6',   // Base blue
    600: '#2563eb',   // Dark blue (main brand)
    700: '#1d4ed8',   // Darker blue
    800: '#1e40af',   // Very dark blue
    900: '#1e3a8a',   // Darkest blue
  },

  // Professional Neutral Palette
  neutral: {
    0: '#ffffff',     // Pure white
    50: '#f8fafc',    // Off white
    100: '#f1f5f9',   // Very light gray
    200: '#e2e8f0',   // Light gray
    300: '#cbd5e1',   // Medium light gray
    400: '#94a3b8',   // Medium gray
    500: '#64748b',   // Base gray
    600: '#475569',   // Dark gray
    700: '#334155',   // Darker gray
    800: '#1e293b',   // Very dark gray
    900: '#0f172a',   // Darkest gray/navy
  },

  // Secondary Accent Colors
  secondary: {
    50: '#faf5ff',    // Very light purple
    100: '#f3e8ff',   // Light purple
    200: '#e9d5ff',   // Medium light purple
    300: '#d8b4fe',   // Medium purple
    400: '#c084fc',   // Medium dark purple
    500: '#a855f7',   // Base purple
    600: '#9333ea',   // Dark purple
    700: '#7c3aed',   // Darker purple (main accent)
    800: '#6b21a8',   // Very dark purple
    900: '#581c87',   // Darkest purple
  },

  // Success Colors
  success: {
    50: '#ecfdf5',    // Very light green
    100: '#d1fae5',   // Light green
    200: '#a7f3d0',   // Medium light green
    300: '#6ee7b7',   // Medium green
    400: '#34d399',   // Medium dark green
    500: '#10b981',   // Base green
    600: '#059669',   // Dark green (main success)
    700: '#047857',   // Darker green
    800: '#065f46',   // Very dark green
    900: '#064e3b',   // Darkest green
  },

  // Warning Colors
  warning: {
    50: '#fffbeb',    // Very light amber
    100: '#fef3c7',   // Light amber
    200: '#fde68a',   // Medium light amber
    300: '#fcd34d',   // Medium amber
    400: '#fbbf24',   // Medium dark amber
    500: '#f59e0b',   // Base amber
    600: '#d97706',   // Dark amber (main warning)
    700: '#b45309',   // Darker amber
    800: '#92400e',   // Very dark amber
    900: '#78350f',   // Darkest amber
  },

  // Error Colors
  error: {
    50: '#fef2f2',    // Very light red
    100: '#fee2e2',   // Light red
    200: '#fecaca',   // Medium light red
    300: '#fca5a5',   // Medium red
    400: '#f87171',   // Medium dark red
    500: '#ef4444',   // Base red
    600: '#dc2626',   // Dark red (main error)
    700: '#b91c1c',   // Darker red
    800: '#991b1b',   // Very dark red
    900: '#7f1d1d',   // Darkest red
  },

  // Special Gradient Colors
  gradients: {
    brand: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
    success: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
    warning: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
    hero: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #7c3aed 100%)',
    glass: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  },

  // Semantic Colors
  semantic: {
    background: {
      primary: '#ffffff',
      secondary: '#f8fafc',
      tertiary: '#f1f5f9',
      inverse: '#0f172a',
    },
    text: {
      primary: '#0f172a',
      secondary: '#475569',
      tertiary: '#64748b',
      inverse: '#ffffff',
      disabled: '#94a3b8',
    },
    border: {
      light: '#e2e8f0',
      medium: '#cbd5e1',
      dark: '#94a3b8',
    },
    surface: {
      elevated: '#ffffff',
      depressed: '#f8fafc',
      overlay: 'rgba(15, 23, 42, 0.8)',
    }
  }
} as const;

export type ColorTokens = typeof colors;
