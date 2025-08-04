// Typography Tokens for Cyberpunk/Futuristic Design System

export const typography = {
  // Font Families
  fontFamily: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
    mono: ['JetBrains Mono', 'monospace'],
    display: ['Space Grotesk', 'system-ui', 'sans-serif'],
  },

  // Font Sizes
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
    '5xl': '3rem',     // 48px
    '6xl': '3.75rem',  // 60px
    '7xl': '4.5rem',   // 72px
    '8xl': '6rem',     // 96px
    '9xl': '8rem',     // 128px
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

  // Text Styles
  textStyles: {
    // Display Text (Large, Bold)
    display: {
      fontFamily: 'display',
      fontWeight: 'bold',
      letterSpacing: 'tight',
    },
    
    // Headings
    h1: {
      fontSize: '4xl',
      fontWeight: 'bold',
      lineHeight: 'tight',
      letterSpacing: 'tight',
    },
    h2: {
      fontSize: '3xl',
      fontWeight: 'semibold',
      lineHeight: 'tight',
      letterSpacing: 'tight',
    },
    h3: {
      fontSize: '2xl',
      fontWeight: 'semibold',
      lineHeight: 'snug',
    },
    h4: {
      fontSize: 'xl',
      fontWeight: 'semibold',
      lineHeight: 'snug',
    },
    h5: {
      fontSize: 'lg',
      fontWeight: 'semibold',
      lineHeight: 'normal',
    },
    h6: {
      fontSize: 'base',
      fontWeight: 'semibold',
      lineHeight: 'normal',
    },

    // Body Text
    body: {
      fontSize: 'base',
      fontWeight: 'normal',
      lineHeight: 'relaxed',
    },
    bodyLarge: {
      fontSize: 'lg',
      fontWeight: 'normal',
      lineHeight: 'relaxed',
    },
    bodySmall: {
      fontSize: 'sm',
      fontWeight: 'normal',
      lineHeight: 'normal',
    },

    // Code Text
    code: {
      fontFamily: 'mono',
      fontSize: 'sm',
      fontWeight: 'normal',
      lineHeight: 'normal',
    },
    codeLarge: {
      fontFamily: 'mono',
      fontSize: 'base',
      fontWeight: 'normal',
      lineHeight: 'normal',
    },

    // Terminal Text
    terminal: {
      fontFamily: 'mono',
      fontSize: 'xs',
      fontWeight: 'normal',
      lineHeight: 'normal',
      letterSpacing: 'wide',
    },

    // Labels
    label: {
      fontSize: 'sm',
      fontWeight: 'medium',
      lineHeight: 'normal',
      letterSpacing: 'wide',
    },

    // Captions
    caption: {
      fontSize: 'xs',
      fontWeight: 'normal',
      lineHeight: 'normal',
      letterSpacing: 'wide',
    },
  },

  // Cyberpunk Specific Text Styles
  cyberpunk: {
    // Terminal-style text
    terminal: {
      fontFamily: 'mono',
      fontSize: 'xs',
      fontWeight: 'normal',
      letterSpacing: 'wider',
      textTransform: 'uppercase' as const,
    },
    
    // Holographic text
    holographic: {
      fontFamily: 'display',
      fontWeight: 'bold',
      letterSpacing: 'widest',
      textTransform: 'uppercase' as const,
    },
    
    // Status text
    status: {
      fontFamily: 'mono',
      fontSize: 'xs',
      fontWeight: 'medium',
      letterSpacing: 'wide',
      textTransform: 'uppercase' as const,
    },
    
    // Command text
    command: {
      fontFamily: 'mono',
      fontSize: 'sm',
      fontWeight: 'semibold',
      letterSpacing: 'wide',
    },
  },
} as const;

// Typography Utility Functions
export const getTextStyle = (styleName: string) => {
  const style = typography.textStyles[styleName as keyof typeof typography.textStyles];
  if (!style) {
    console.warn(`Text style "${styleName}" not found`);
    return typography.textStyles.body;
  }
  return style;
};

export const getCyberpunkStyle = (styleName: string) => {
  const style = typography.cyberpunk[styleName as keyof typeof typography.cyberpunk];
  if (!style) {
    console.warn(`Cyberpunk style "${styleName}" not found`);
    return typography.cyberpunk.terminal;
  }
  return style;
};

// CSS Class Generators
export const generateTypographyClasses = () => {
  const classes: Record<string, string> = {};
  
  // Generate classes for text styles
  Object.entries(typography.textStyles).forEach(([name, style]) => {
    classes[`text-${name}`] = `
      font-family: ${style.fontFamily || 'sans'};
      font-size: ${style.fontSize || 'base'};
      font-weight: ${style.fontWeight || 'normal'};
      line-height: ${style.lineHeight || 'normal'};
      letter-spacing: ${style.letterSpacing || 'normal'};
      ${style.textTransform ? `text-transform: ${style.textTransform};` : ''}
    `.trim();
  });

  // Generate classes for cyberpunk styles
  Object.entries(typography.cyberpunk).forEach(([name, style]) => {
    classes[`cyberpunk-${name}`] = `
      font-family: ${style.fontFamily || 'mono'};
      font-size: ${style.fontSize || 'xs'};
      font-weight: ${style.fontWeight || 'normal'};
      letter-spacing: ${style.letterSpacing || 'wide'};
      ${style.textTransform ? `text-transform: ${style.textTransform};` : ''}
    `.trim();
  });

  return classes;
};

export type TypographyToken = typeof typography;
export type TextStyle = keyof typeof typography.textStyles;
export type CyberpunkStyle = keyof typeof typography.cyberpunk; 