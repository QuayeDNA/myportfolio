// Spacing Tokens for Cyberpunk/Futuristic Design System

export const spacing = {
  // Base spacing scale (4px grid)
  0: '0px',
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  3: '0.75rem',   // 12px
  4: '1rem',      // 16px
  5: '1.25rem',   // 20px
  6: '1.5rem',    // 24px
  8: '2rem',      // 32px
  10: '2.5rem',   // 40px
  12: '3rem',     // 48px
  16: '4rem',     // 64px
  20: '5rem',     // 80px
  24: '6rem',     // 96px
  32: '8rem',     // 128px
  40: '10rem',    // 160px
  48: '12rem',    // 192px
  56: '14rem',    // 224px
  64: '16rem',    // 256px

  // Component-specific spacing
  component: {
    // Card spacing
    card: {
      padding: '1.5rem',
      gap: '1rem',
      borderRadius: '0.75rem',
      margin: '1rem',
    },
    
    // Button spacing
    button: {
      padding: {
        sm: '0.5rem 1rem',
        md: '0.75rem 1.5rem',
        lg: '1rem 2rem',
      },
      gap: '0.5rem',
      borderRadius: '0.5rem',
    },
    
    // Navigation spacing
    navigation: {
      padding: '1rem',
      gap: '0.75rem',
      borderRadius: '0.5rem',
    },
    
    // Panel spacing
    panel: {
      padding: '1.5rem',
      gap: '1rem',
      borderRadius: '1rem',
      margin: '1rem',
    },
    
    // Terminal spacing
    terminal: {
      padding: '1rem',
      gap: '0.5rem',
      borderRadius: '0.25rem',
    },
  },

  // Layout spacing
  layout: {
    // Container spacing
    container: {
      padding: '2rem',
      maxWidth: '1200px',
      margin: '0 auto',
    },
    
    // Section spacing
    section: {
      padding: '4rem 2rem',
      gap: '2rem',
    },
    
    // Grid spacing
    grid: {
      gap: '1.5rem',
      columnGap: '1.5rem',
      rowGap: '1.5rem',
    },
    
    // Stack spacing
    stack: {
      gap: '1rem',
    },
  },

  // Responsive spacing
  responsive: {
    mobile: {
      padding: '1rem',
      gap: '0.75rem',
      margin: '0.5rem',
    },
    tablet: {
      padding: '1.5rem',
      gap: '1rem',
      margin: '1rem',
    },
    desktop: {
      padding: '2rem',
      gap: '1.5rem',
      margin: '1.5rem',
    },
  },

  // Cyberpunk-specific spacing
  cyberpunk: {
    // Orb spacing
    orb: {
      size: {
        sm: '4rem',
        md: '5rem',
        lg: '6rem',
      },
      gap: '0.5rem',
      padding: '0.25rem',
    },
    
    // Glow spacing
    glow: {
      offset: '0.125rem',
      blur: '0.5rem',
      spread: '0.25rem',
    },
    
    // Border spacing
    border: {
      thin: '1px',
      medium: '2px',
      thick: '3px',
    },
    
    // Shadow spacing
    shadow: {
      offset: '0.25rem',
      blur: '1rem',
      spread: '0.125rem',
    },
  },
} as const;

// Spacing Utility Functions
export const getSpacing = (path: string) => {
  const keys = path.split('.');
  let current: any = spacing;
  
  for (const key of keys) {
    if (current[key] === undefined) {
      console.warn(`Spacing path "${path}" not found`);
      return '0px';
    }
    current = current[key];
  }
  
  return current;
};

// Responsive spacing helper
export const getResponsiveSpacing = (size: 'mobile' | 'tablet' | 'desktop', property: string) => {
  const responsiveSpacing = spacing.responsive[size];
  return responsiveSpacing[property as keyof typeof responsiveSpacing] || '1rem';
};

// Component spacing helper
export const getComponentSpacing = (component: string, property: string) => {
  const componentSpacing = spacing.component[component as keyof typeof spacing.component];
  if (!componentSpacing) {
    console.warn(`Component spacing "${component}" not found`);
    return '1rem';
  }
  
  if (typeof componentSpacing === 'object' && property in componentSpacing) {
    return componentSpacing[property as keyof typeof componentSpacing];
  }
  
  return componentSpacing;
};

// CSS Class Generators
export const generateSpacingClasses = () => {
  const classes: Record<string, string> = {};
  
  // Generate spacing classes
  Object.entries(spacing).forEach(([name, value], _index) => {
    if (typeof value === 'string') {
      classes[`spacing-${name}`] = value;
    }
  });
  
  return classes;
};

export type SpacingToken = typeof spacing;
export type ComponentSpacing = keyof typeof spacing.component;
export type ResponsiveSize = keyof typeof spacing.responsive; 