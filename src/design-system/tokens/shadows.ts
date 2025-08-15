// Professional Shadow System
export const shadows = {
  // Basic shadow tokens
  none: 'none',
  
  // Subtle shadows for elevated surfaces
  xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',

  // Inner shadows for depressed surfaces
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  innerLg: 'inset 0 4px 8px 0 rgba(0, 0, 0, 0.1)',

  // Colored shadows for brand elements
  primary: {
    sm: '0 1px 3px 0 rgba(37, 99, 235, 0.2), 0 1px 2px 0 rgba(37, 99, 235, 0.12)',
    md: '0 4px 6px -1px rgba(37, 99, 235, 0.2), 0 2px 4px -1px rgba(37, 99, 235, 0.12)',
    lg: '0 10px 15px -3px rgba(37, 99, 235, 0.2), 0 4px 6px -2px rgba(37, 99, 235, 0.1)',
    xl: '0 20px 25px -5px rgba(37, 99, 235, 0.2), 0 10px 10px -5px rgba(37, 99, 235, 0.08)',
  },

  secondary: {
    sm: '0 1px 3px 0 rgba(124, 58, 237, 0.2), 0 1px 2px 0 rgba(124, 58, 237, 0.12)',
    md: '0 4px 6px -1px rgba(124, 58, 237, 0.2), 0 2px 4px -1px rgba(124, 58, 237, 0.12)',
    lg: '0 10px 15px -3px rgba(124, 58, 237, 0.2), 0 4px 6px -2px rgba(124, 58, 237, 0.1)',
    xl: '0 20px 25px -5px rgba(124, 58, 237, 0.2), 0 10px 10px -5px rgba(124, 58, 237, 0.08)',
  },

  // Semantic shadows
  semantic: {
    // Card shadows
    card: {
      resting: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      hover: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      active: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      elevated: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    },

    // Button shadows
    button: {
      resting: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      hover: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      pressed: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
      focus: '0 0 0 3px rgba(37, 99, 235, 0.1)',
    },

    // Modal/overlay shadows
    modal: {
      backdrop: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      dialog: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    },

    // Navigation shadows
    nav: {
      header: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      sidebar: '2px 0 8px 0 rgba(0, 0, 0, 0.05)',
      dropdown: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    },

    // Form shadows
    input: {
      resting: 'inset 0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      focus: '0 0 0 3px rgba(37, 99, 235, 0.1), inset 0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      error: '0 0 0 3px rgba(220, 38, 38, 0.1), inset 0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      success: '0 0 0 3px rgba(5, 150, 105, 0.1), inset 0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    },

    // Special effect shadows
    glow: {
      primary: '0 0 20px rgba(37, 99, 235, 0.3)',
      secondary: '0 0 20px rgba(124, 58, 237, 0.3)',
      success: '0 0 20px rgba(5, 150, 105, 0.3)',
      warning: '0 0 20px rgba(217, 119, 6, 0.3)',
      error: '0 0 20px rgba(220, 38, 38, 0.3)',
    }
  }
} as const;

export type ShadowTokens = typeof shadows;
