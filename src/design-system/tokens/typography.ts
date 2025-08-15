// Professional Typography System
export const typography = {
  // Font Families
  fontFamily: {
    sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
    serif: ['Georgia', 'Times New Roman', 'serif'],
    mono: ['JetBrains Mono', 'Cascadia Code', 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', 'monospace'],
    display: ['Cal Sans', 'Inter', 'system-ui', 'sans-serif'], // For hero text and headings
    heading: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'], // For section headings
  },

  // Font Sizes (using rem for scalability)
  fontSize: {
    xs: '0.75rem',      // 12px
    sm: '0.875rem',     // 14px
    base: '1rem',       // 16px (base)
    lg: '1.125rem',     // 18px
    xl: '1.25rem',      // 20px
    '2xl': '1.5rem',    // 24px
    '3xl': '1.875rem',  // 30px
    '4xl': '2.25rem',   // 36px
    '5xl': '3rem',      // 48px
    '6xl': '3.75rem',   // 60px
    '7xl': '4.5rem',    // 72px
    '8xl': '6rem',      // 96px
    '9xl': '8rem',      // 128px
  },

  // Font Weights
  fontWeight: {
    thin: '100',
    extralight: '200',
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900',
  },

  // Line Heights
  lineHeight: {
    none: '1',
    tight: '1.25',
    snug: '1.375',
    normal: '1.5',
    relaxed: '1.625',
    loose: '2',
  },

  // Letter Spacing
  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0em',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },

  // Text Styles (Combined properties for common use cases)
  textStyles: {
    // Display Text (Hero sections)
    'display-2xl': {
      fontSize: '4.5rem',      // 72px
      lineHeight: '1.1',
      fontWeight: '700',
      letterSpacing: '-0.025em',
      fontFamily: 'display',
    },
    'display-xl': {
      fontSize: '3.75rem',     // 60px
      lineHeight: '1.1',
      fontWeight: '700',
      letterSpacing: '-0.025em',
      fontFamily: 'display',
    },
    'display-lg': {
      fontSize: '3rem',        // 48px
      lineHeight: '1.2',
      fontWeight: '600',
      letterSpacing: '-0.025em',
      fontFamily: 'display',
    },

    // Headings
    'heading-xl': {
      fontSize: '2.25rem',     // 36px
      lineHeight: '1.25',
      fontWeight: '600',
      letterSpacing: '-0.025em',
      fontFamily: 'heading',
    },
    'heading-lg': {
      fontSize: '1.875rem',    // 30px
      lineHeight: '1.33',
      fontWeight: '600',
      letterSpacing: '-0.025em',
      fontFamily: 'heading',
    },
    'heading-md': {
      fontSize: '1.5rem',      // 24px
      lineHeight: '1.33',
      fontWeight: '600',
      letterSpacing: '0em',
      fontFamily: 'heading',
    },
    'heading-sm': {
      fontSize: '1.25rem',     // 20px
      lineHeight: '1.4',
      fontWeight: '600',
      letterSpacing: '0em',
      fontFamily: 'heading',
    },

    // Body Text
    'body-xl': {
      fontSize: '1.125rem',    // 18px
      lineHeight: '1.56',
      fontWeight: '400',
      letterSpacing: '0em',
      fontFamily: 'sans',
    },
    'body-lg': {
      fontSize: '1rem',        // 16px
      lineHeight: '1.5',
      fontWeight: '400',
      letterSpacing: '0em',
      fontFamily: 'sans',
    },
    'body-md': {
      fontSize: '0.875rem',    // 14px
      lineHeight: '1.43',
      fontWeight: '400',
      letterSpacing: '0em',
      fontFamily: 'sans',
    },
    'body-sm': {
      fontSize: '0.75rem',     // 12px
      lineHeight: '1.33',
      fontWeight: '400',
      letterSpacing: '0em',
      fontFamily: 'sans',
    },

    // Labels and UI Text
    'label-lg': {
      fontSize: '0.875rem',    // 14px
      lineHeight: '1.43',
      fontWeight: '500',
      letterSpacing: '0em',
      fontFamily: 'sans',
    },
    'label-md': {
      fontSize: '0.75rem',     // 12px
      lineHeight: '1.33',
      fontWeight: '500',
      letterSpacing: '0.025em',
      fontFamily: 'sans',
    },
    'label-sm': {
      fontSize: '0.6875rem',   // 11px
      lineHeight: '1.27',
      fontWeight: '500',
      letterSpacing: '0.05em',
      fontFamily: 'sans',
    },

    // Code and Monospace
    'code-lg': {
      fontSize: '0.875rem',    // 14px
      lineHeight: '1.71',
      fontWeight: '400',
      letterSpacing: '0em',
      fontFamily: 'mono',
    },
    'code-md': {
      fontSize: '0.8125rem',   // 13px
      lineHeight: '1.54',
      fontWeight: '400',
      letterSpacing: '0em',
      fontFamily: 'mono',
    },
    'code-sm': {
      fontSize: '0.75rem',     // 12px
      lineHeight: '1.67',
      fontWeight: '400',
      letterSpacing: '0em',
      fontFamily: 'mono',
    },
  }
} as const;

export type TypographyTokens = typeof typography;
