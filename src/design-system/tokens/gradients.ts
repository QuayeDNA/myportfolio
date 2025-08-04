// Gradient Tokens for Cyberpunk/Futuristic Design System

export const gradients = {
  // Base gradients
  base: {
    primary: 'linear-gradient(135deg, #0ea5e9 0%, #7c3aed 100%)',
    secondary: 'linear-gradient(135deg, #7c3aed 0%, #10b981 100%)',
    accent: 'linear-gradient(135deg, #10b981 0%, #f97316 100%)',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
    glass: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%)',
  },

  // Cyberpunk gradients
  cyberpunk: {
    // Cyan gradients
    cyan: {
      light: 'linear-gradient(135deg, rgba(6, 182, 212, 0.3) 0%, rgba(6, 182, 212, 0.1) 100%)',
      medium: 'linear-gradient(135deg, rgba(6, 182, 212, 0.5) 0%, rgba(6, 182, 212, 0.2) 100%)',
      strong: 'linear-gradient(135deg, rgba(6, 182, 212, 0.7) 0%, rgba(6, 182, 212, 0.3) 100%)',
      glow: 'linear-gradient(135deg, rgba(6, 182, 212, 0.3) 0%, rgba(139, 92, 246, 0.3) 100%)',
    },
    
    // Purple gradients
    purple: {
      light: 'linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(139, 92, 246, 0.1) 100%)',
      medium: 'linear-gradient(135deg, rgba(139, 92, 246, 0.5) 0%, rgba(139, 92, 246, 0.2) 100%)',
      strong: 'linear-gradient(135deg, rgba(139, 92, 246, 0.7) 0%, rgba(139, 92, 246, 0.3) 100%)',
      glow: 'linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(236, 72, 153, 0.3) 100%)',
    },
    
    // Green gradients
    green: {
      light: 'linear-gradient(135deg, rgba(16, 185, 129, 0.3) 0%, rgba(16, 185, 129, 0.1) 100%)',
      medium: 'linear-gradient(135deg, rgba(16, 185, 129, 0.5) 0%, rgba(16, 185, 129, 0.2) 100%)',
      strong: 'linear-gradient(135deg, rgba(16, 185, 129, 0.7) 0%, rgba(16, 185, 129, 0.3) 100%)',
      glow: 'linear-gradient(135deg, rgba(16, 185, 129, 0.3) 0%, rgba(6, 182, 212, 0.3) 100%)',
    },
    
    // Orange gradients
    orange: {
      light: 'linear-gradient(135deg, rgba(249, 115, 22, 0.3) 0%, rgba(249, 115, 22, 0.1) 100%)',
      medium: 'linear-gradient(135deg, rgba(249, 115, 22, 0.5) 0%, rgba(249, 115, 22, 0.2) 100%)',
      strong: 'linear-gradient(135deg, rgba(249, 115, 22, 0.7) 0%, rgba(249, 115, 22, 0.3) 100%)',
      glow: 'linear-gradient(135deg, rgba(249, 115, 22, 0.3) 0%, rgba(239, 68, 68, 0.3) 100%)',
    },
    
    // Red gradients
    red: {
      light: 'linear-gradient(135deg, rgba(239, 68, 68, 0.3) 0%, rgba(239, 68, 68, 0.1) 100%)',
      medium: 'linear-gradient(135deg, rgba(239, 68, 68, 0.5) 0%, rgba(239, 68, 68, 0.2) 100%)',
      strong: 'linear-gradient(135deg, rgba(239, 68, 68, 0.7) 0%, rgba(239, 68, 68, 0.3) 100%)',
      glow: 'linear-gradient(135deg, rgba(239, 68, 68, 0.3) 0%, rgba(249, 115, 22, 0.3) 100%)',
    },
  },

  // Component-specific gradients
  component: {
    // Card gradients
    card: {
      default: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%)',
      hover: 'linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(15, 23, 42, 1) 100%)',
      active: 'linear-gradient(135deg, rgba(30, 41, 59, 1) 0%, rgba(15, 23, 42, 1) 100%)',
      elevated: 'linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.98) 100%)',
    },
    
    // Button gradients
    button: {
      primary: 'linear-gradient(135deg, #0ea5e9 0%, #7c3aed 100%)',
      secondary: 'linear-gradient(135deg, #7c3aed 0%, #10b981 100%)',
      accent: 'linear-gradient(135deg, #10b981 0%, #f97316 100%)',
      danger: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      success: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    },
    
    // Navigation gradients
    navigation: {
      default: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%)',
      hover: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(6, 182, 212, 0.05) 100%)',
      active: 'linear-gradient(135deg, rgba(6, 182, 212, 0.2) 0%, rgba(6, 182, 212, 0.1) 100%)',
    },
    
    // Panel gradients
    panel: {
      default: 'linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(15, 23, 42, 0.95) 100%)',
      hover: 'linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 1) 100%)',
      elevated: 'linear-gradient(135deg, rgba(30, 41, 59, 1) 0%, rgba(15, 23, 42, 1) 100%)',
    },
    
    // Terminal gradients
    terminal: {
      default: 'linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.9) 100%)',
      active: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(6, 182, 212, 0.05) 100%)',
      glow: 'linear-gradient(135deg, rgba(6, 182, 212, 0.2) 0%, rgba(6, 182, 212, 0.1) 100%)',
    },
    
    // Orb gradients
    orb: {
      default: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.9) 100%)',
      hover: 'linear-gradient(135deg, rgba(15, 23, 42, 1) 0%, rgba(30, 41, 59, 0.95) 100%)',
      active: 'linear-gradient(135deg, rgba(15, 23, 42, 1) 0%, rgba(30, 41, 59, 1) 100%)',
    },
  },

  // Zone-specific gradients
  zone: {
    command: {
      primary: 'linear-gradient(135deg, #06b6d4 0%, #0ea5e9 100%)',
      background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(14, 165, 233, 0.05) 100%)',
      glow: 'linear-gradient(135deg, rgba(6, 182, 212, 0.3) 0%, rgba(14, 165, 233, 0.3) 100%)',
    },
    development: {
      primary: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.05) 100%)',
      glow: 'linear-gradient(135deg, rgba(16, 185, 129, 0.3) 0%, rgba(5, 150, 105, 0.3) 100%)',
    },
    design: {
      primary: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
      background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(168, 85, 247, 0.05) 100%)',
      glow: 'linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(168, 85, 247, 0.3) 100%)',
    },
    gamedev: {
      primary: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
      background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.1) 0%, rgba(234, 88, 12, 0.05) 100%)',
      glow: 'linear-gradient(135deg, rgba(249, 115, 22, 0.3) 0%, rgba(234, 88, 12, 0.3) 100%)',
    },
  },

  // Special effect gradients
  effects: {
    // Holographic effect
    holographic: 'linear-gradient(135deg, rgba(6, 182, 212, 0.3) 0%, rgba(139, 92, 246, 0.3) 50%, rgba(236, 72, 153, 0.3) 100%)',
    
    // Energy field
    energy: 'linear-gradient(135deg, rgba(16, 185, 129, 0.4) 0%, rgba(6, 182, 212, 0.4) 50%, rgba(16, 185, 129, 0.4) 100%)',
    
    // Glitch effect
    glitch: 'linear-gradient(135deg, rgba(239, 68, 68, 0.5) 0%, rgba(6, 182, 212, 0.5) 50%, rgba(239, 68, 68, 0.5) 100%)',
    
    // Warning effect
    warning: 'linear-gradient(135deg, rgba(245, 158, 11, 0.4) 0%, rgba(217, 119, 6, 0.4) 100%)',
    
    // Error effect
    error: 'linear-gradient(135deg, rgba(239, 68, 68, 0.4) 0%, rgba(220, 38, 38, 0.4) 100%)',
    
    // Success effect
    success: 'linear-gradient(135deg, rgba(16, 185, 129, 0.4) 0%, rgba(5, 150, 105, 0.4) 100%)',
  },

  // Utility functions
  utils: {
    // Create gradient string
    createGradient: (direction: string, colors: string[], stops?: number[]) => {
      const colorStops = colors.map((color, index) => {
        const stop = stops?.[index] || (index / (colors.length - 1)) * 100;
        return `${color} ${stop}%`;
      }).join(', ');
      
      return `linear-gradient(${direction}, ${colorStops})`;
    },
    
    // Get component gradient
    getComponentGradient: (component: string, variant: string) => {
      const componentGradients = gradients.component[component as keyof typeof gradients.component];
      if (!componentGradients) {
        console.warn(`Component gradient "${component}" not found`);
        return gradients.base.primary;
      }
      
      const gradient = componentGradients[variant as keyof typeof componentGradients];
      if (!gradient) {
        console.warn(`Gradient variant "${variant}" not found for component "${component}"`);
        return gradients.base.primary;
      }
      
      return gradient;
    },
    
    // Get zone gradient
    getZoneGradient: (zone: string, type: string) => {
      const zoneGradients = gradients.zone[zone as keyof typeof gradients.zone];
      if (!zoneGradients) {
        console.warn(`Zone gradient "${zone}" not found`);
        return gradients.zone.command.primary;
      }
      
      const gradient = zoneGradients[type as keyof typeof zoneGradients];
      if (!gradient) {
        console.warn(`Gradient type "${type}" not found for zone "${zone}"`);
        return gradients.zone.command.primary;
      }
      
      return gradient;
    },
    
    // Get cyberpunk gradient
    getCyberpunkGradient: (color: string, intensity: string) => {
      const cyberpunkGradients = gradients.cyberpunk[color as keyof typeof gradients.cyberpunk];
      if (!cyberpunkGradients) {
        console.warn(`Cyberpunk gradient color "${color}" not found`);
        return gradients.cyberpunk.cyan.medium;
      }
      
      const gradient = cyberpunkGradients[intensity as keyof typeof cyberpunkGradients];
      if (!gradient) {
        console.warn(`Gradient intensity "${intensity}" not found for color "${color}"`);
        return gradients.cyberpunk.cyan.medium;
      }
      
      return gradient;
    },
  },
} as const;

// Gradient utility functions
export const getGradient = (path: string) => {
  const keys = path.split('.');
  let current: any = gradients;
  
  for (const key of keys) {
    if (current[key] === undefined) {
      console.warn(`Gradient path "${path}" not found`);
      return gradients.base.primary;
    }
    current = current[key];
  }
  
  return current;
};

// CSS Class Generators
export const generateGradientClasses = () => {
  const classes: Record<string, string> = {};
  
  // Generate base gradient classes
  Object.entries(gradients.base).forEach(([name, value]) => {
    classes[`gradient-${name}`] = `background: ${value};`;
  });
  
  // Generate cyberpunk gradient classes
  Object.entries(gradients.cyberpunk).forEach(([color, intensities]) => {
    Object.entries(intensities).forEach(([intensity, value]) => {
      classes[`gradient-cyberpunk-${color}-${intensity}`] = `background: ${value};`;
    });
  });
  
  // Generate component gradient classes
  Object.entries(gradients.component).forEach(([component, variants]) => {
    Object.entries(variants).forEach(([variant, value]) => {
      classes[`gradient-${component}-${variant}`] = `background: ${value};`;
    });
  });
  
  // Generate zone gradient classes
  Object.entries(gradients.zone).forEach(([zone, types]) => {
    Object.entries(types).forEach(([type, value]) => {
      classes[`gradient-zone-${zone}-${type}`] = `background: ${value};`;
    });
  });
  
  // Generate effect gradient classes
  Object.entries(gradients.effects).forEach(([effect, value]) => {
    classes[`gradient-effect-${effect}`] = `background: ${value};`;
  });
  
  return classes;
};

export type GradientToken = typeof gradients;
export type CyberpunkGradient = keyof typeof gradients.cyberpunk;
export type ComponentGradient = keyof typeof gradients.component;
export type ZoneGradient = keyof typeof gradients.zone;
export type EffectGradient = keyof typeof gradients.effects; 