// Main theme configuration combining all design tokens
import { colors } from './tokens/colors';
import { typography } from './tokens/typography';
import { spacing } from './tokens/spacing';
import { shadows } from './tokens/shadows';
import { animations } from './tokens/animations';
import { gradients } from './tokens/gradients';

export const theme = {
  colors,
  typography,
  spacing,
  shadows,
  animations,
  gradients,

  // Breakpoints for responsive design
  breakpoints: {
    xs: '320px',      // Extra small devices
    sm: '640px',      // Small devices (phones)
    md: '768px',      // Medium devices (tablets)
    lg: '1024px',     // Large devices (desktops)
    xl: '1280px',     // Extra large devices
    '2xl': '1536px',  // 2X large devices
  },

  // Z-index scale
  zIndex: {
    hide: -1,
    auto: 'auto',
    base: 0,
    docked: 10,
    dropdown: 1000,
    sticky: 1100,
    banner: 1200,
    overlay: 1300,
    modal: 1400,
    popover: 1500,
    skipLink: 1600,
    toast: 1700,
    tooltip: 1800,
  },

  // Border radius values
  borderRadius: {
    none: '0',
    xs: '0.125rem',   // 2px
    sm: '0.25rem',    // 4px
    md: '0.375rem',   // 6px
    lg: '0.5rem',     // 8px
    xl: '0.75rem',    // 12px
    '2xl': '1rem',    // 16px
    '3xl': '1.5rem',  // 24px
    full: '9999px',   // Fully rounded
  },

  // Border width values
  borderWidth: {
    0: '0',
    1: '1px',
    2: '2px',
    4: '4px',
    8: '8px',
  },

  // Opacity values
  opacity: {
    0: '0',
    5: '0.05',
    10: '0.1',
    20: '0.2',
    25: '0.25',
    30: '0.3',
    40: '0.4',
    50: '0.5',
    60: '0.6',
    70: '0.7',
    75: '0.75',
    80: '0.8',
    90: '0.9',
    95: '0.95',
    100: '1',
  },

  // Container max widths
  container: {
    xs: '475px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
} as const;

export type Theme = typeof theme;

// Export individual token types
export type { ColorTokens } from './tokens/colors';
export type { TypographyTokens } from './tokens/typography';
export type { SpacingTokens } from './tokens/spacing';
export type { ShadowTokens } from './tokens/shadows';
export type { AnimationTokens } from './tokens/animations';
export type { GradientTokens } from './tokens/gradients';

// Export all tokens for direct access
export {
  colors,
  typography,
  spacing,
  shadows,
  animations,
  gradients,
};
