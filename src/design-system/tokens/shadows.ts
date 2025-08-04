// Shadow Tokens for Cyberpunk/Futuristic Design System

export const shadows = {
  // Base shadows
  base: {
    none: 'none',
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  },

  // Cyberpunk glow shadows
  glow: {
    cyan: {
      sm: '0 0 5px rgba(6, 182, 212, 0.3)',
      md: '0 0 10px rgba(6, 182, 212, 0.4)',
      lg: '0 0 20px rgba(6, 182, 212, 0.5)',
      xl: '0 0 30px rgba(6, 182, 212, 0.6)',
      '2xl': '0 0 40px rgba(6, 182, 212, 0.7)',
    },
    purple: {
      sm: '0 0 5px rgba(139, 92, 246, 0.3)',
      md: '0 0 10px rgba(139, 92, 246, 0.4)',
      lg: '0 0 20px rgba(139, 92, 246, 0.5)',
      xl: '0 0 30px rgba(139, 92, 246, 0.6)',
      '2xl': '0 0 40px rgba(139, 92, 246, 0.7)',
    },
    green: {
      sm: '0 0 5px rgba(16, 185, 129, 0.3)',
      md: '0 0 10px rgba(16, 185, 129, 0.4)',
      lg: '0 0 20px rgba(16, 185, 129, 0.5)',
      xl: '0 0 30px rgba(16, 185, 129, 0.6)',
      '2xl': '0 0 40px rgba(16, 185, 129, 0.7)',
    },
    orange: {
      sm: '0 0 5px rgba(249, 115, 22, 0.3)',
      md: '0 0 10px rgba(249, 115, 22, 0.4)',
      lg: '0 0 20px rgba(249, 115, 22, 0.5)',
      xl: '0 0 30px rgba(249, 115, 22, 0.6)',
      '2xl': '0 0 40px rgba(249, 115, 22, 0.7)',
    },
    red: {
      sm: '0 0 5px rgba(239, 68, 68, 0.3)',
      md: '0 0 10px rgba(239, 68, 68, 0.4)',
      lg: '0 0 20px rgba(239, 68, 68, 0.5)',
      xl: '0 0 30px rgba(239, 68, 68, 0.6)',
      '2xl': '0 0 40px rgba(239, 68, 68, 0.7)',
    },
  },

  // Component-specific shadows
  component: {
    // Card shadows
    card: {
      default: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      hover: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      active: '0 2px 4px -1px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.06)',
      elevated: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    },
    
    // Button shadows
    button: {
      default: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      hover: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      active: '0 1px 2px 0 rgba(0, 0, 0, 0.1)',
      disabled: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    },
    
    // Navigation shadows
    navigation: {
      default: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      hover: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      active: '0 2px 4px -1px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.06)',
    },
    
    // Panel shadows
    panel: {
      default: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      hover: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      elevated: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    },
    
    // Terminal shadows
    terminal: {
      default: '0 2px 4px -1px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.06)',
      active: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      glow: '0 0 10px rgba(6, 182, 212, 0.4), 0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    },
    
    // Orb shadows
    orb: {
      default: '0 0 20px rgba(6, 182, 212, 0.3), 0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      hover: '0 0 30px rgba(6, 182, 212, 0.6), 0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      active: '0 0 15px rgba(6, 182, 212, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.1)',
      pulse: '0 0 20px rgba(6, 182, 212, 0.5), 0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    },
  },

  // Glass morphism shadows
  glass: {
    light: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
    medium: '0 8px 32px 0 rgba(31, 38, 135, 0.37), 0 4px 16px 0 rgba(31, 38, 135, 0.37)',
    heavy: '0 8px 32px 0 rgba(31, 38, 135, 0.37), 0 4px 16px 0 rgba(31, 38, 135, 0.37), 0 2px 8px 0 rgba(31, 38, 135, 0.37)',
  },

  // Inset shadows
  inset: {
    light: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
    medium: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06), inset 0 1px 2px 0 rgba(0, 0, 0, 0.1)',
    heavy: 'inset 0 4px 6px -1px rgba(0, 0, 0, 0.1), inset 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  },

  // Cyberpunk specific shadows
  cyberpunk: {
    // Holographic effect
    holographic: {
      light: '0 0 10px rgba(6, 182, 212, 0.3), 0 0 20px rgba(139, 92, 246, 0.2)',
      medium: '0 0 20px rgba(6, 182, 212, 0.4), 0 0 40px rgba(139, 92, 246, 0.3)',
      heavy: '0 0 30px rgba(6, 182, 212, 0.5), 0 0 60px rgba(139, 92, 246, 0.4)',
    },
    
    // Energy field
    energy: {
      light: '0 0 15px rgba(16, 185, 129, 0.4), 0 0 30px rgba(16, 185, 129, 0.2)',
      medium: '0 0 25px rgba(16, 185, 129, 0.5), 0 0 50px rgba(16, 185, 129, 0.3)',
      heavy: '0 0 35px rgba(16, 185, 129, 0.6), 0 0 70px rgba(16, 185, 129, 0.4)',
    },
    
    // Warning/Error
    warning: {
      light: '0 0 10px rgba(245, 158, 11, 0.4)',
      medium: '0 0 20px rgba(245, 158, 11, 0.5)',
      heavy: '0 0 30px rgba(245, 158, 11, 0.6)',
    },
    error: {
      light: '0 0 10px rgba(239, 68, 68, 0.4)',
      medium: '0 0 20px rgba(239, 68, 68, 0.5)',
      heavy: '0 0 30px rgba(239, 68, 68, 0.6)',
    },
  },

  // Utility functions
  utils: {
    // Create shadow with color
    createGlowShadow: (color: string, intensity: 'sm' | 'md' | 'lg' | 'xl' | '2xl' = 'md') => {
      const intensities = {
        sm: 0.3,
        md: 0.4,
        lg: 0.5,
        xl: 0.6,
        '2xl': 0.7,
      };
      
      return `0 0 10px ${color.replace(')', `, ${intensities[intensity]})`)}`;
    },
    
    // Create multiple shadows
    createMultiShadow: (...shadowStrings: string[]) => {
      return shadowStrings.join(', ');
    },
    
    // Get component shadow
    getComponentShadow: (component: string, state: string) => {
      const componentShadows = shadows.component[component as keyof typeof shadows.component];
      if (!componentShadows) {
        console.warn(`Component shadow "${component}" not found`);
        return shadows.base.md;
      }
      
      const shadow = componentShadows[state as keyof typeof componentShadows];
      if (!shadow) {
        console.warn(`Shadow state "${state}" not found for component "${component}"`);
        return shadows.base.md;
      }
      
      return shadow;
    },
    
    // Get glow shadow
    getGlowShadow: (color: string, size: 'sm' | 'md' | 'lg' | 'xl' | '2xl' = 'md') => {
      const glowShadows = shadows.glow[color as keyof typeof shadows.glow];
      if (!glowShadows) {
        console.warn(`Glow color "${color}" not found`);
        return shadows.glow.cyan.md;
      }
      
      return glowShadows[size];
    },
  },
} as const;

// Shadow utility functions
export const getShadow = (path: string) => {
  const keys = path.split('.');
  let current: any = shadows;
  
  for (const key of keys) {
    if (current[key] === undefined) {
      console.warn(`Shadow path "${path}" not found`);
      return shadows.base.md;
    }
    current = current[key];
  }
  
  return current;
};

// CSS Class Generators
export const generateShadowClasses = () => {
  const classes: Record<string, string> = {};
  
  // Generate base shadow classes
  Object.entries(shadows.base).forEach(([name, value]) => {
    classes[`shadow-${name}`] = `box-shadow: ${value};`;
  });
  
  // Generate glow shadow classes
  Object.entries(shadows.glow).forEach(([color, sizes]) => {
    Object.entries(sizes).forEach(([size, value]) => {
      classes[`shadow-glow-${color}-${size}`] = `box-shadow: ${value};`;
    });
  });
  
  // Generate component shadow classes
  Object.entries(shadows.component).forEach(([component, states]) => {
    Object.entries(states).forEach(([state, value]) => {
      classes[`shadow-${component}-${state}`] = `box-shadow: ${value};`;
    });
  });
  
  return classes;
};

export type ShadowToken = typeof shadows;
export type GlowColor = keyof typeof shadows.glow;
export type ComponentShadow = keyof typeof shadows.component; 