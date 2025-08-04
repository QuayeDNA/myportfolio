// Animation Tokens for Cyberpunk/Futuristic Design System

export const animations = {
  // Duration
  duration: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
    slower: '700ms',
    slowest: '1000ms',
  },

  // Easing
  easing: {
    linear: 'linear',
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
    cubic: 'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    elastic: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  },

  // Keyframes
  keyframes: {
    // Glow animations
    glow: {
      '0%': { boxShadow: '0 0 20px rgba(139, 92, 246, 0.3)' },
      '100%': { boxShadow: '0 0 30px rgba(139, 92, 246, 0.6)' },
    },
    
    // Float animation
    float: {
      '0%, 100%': { transform: 'translateY(0px)' },
      '50%': { transform: 'translateY(-10px)' },
    },
    
    // Pulse animation
    pulse: {
      '0%, 100%': { opacity: '1' },
      '50%': { opacity: '0.5' },
    },
    
    // Scan animation
    scan: {
      '0%': { transform: 'translateX(-100%)' },
      '100%': { transform: 'translateX(100%)' },
    },
    
    // Glitch animation
    glitch: {
      '0%': { transform: 'translate(0)' },
      '20%': { transform: 'translate(-2px, 2px)' },
      '40%': { transform: 'translate(-2px, -2px)' },
      '60%': { transform: 'translate(2px, 2px)' },
      '80%': { transform: 'translate(2px, -2px)' },
      '100%': { transform: 'translate(0)' },
    },
    
    // Fade animations
    fadeIn: {
      '0%': { opacity: '0' },
      '100%': { opacity: '1' },
    },
    fadeOut: {
      '0%': { opacity: '1' },
      '100%': { opacity: '0' },
    },
    
    // Slide animations
    slideInFromTop: {
      '0%': { transform: 'translateY(-100%)', opacity: '0' },
      '100%': { transform: 'translateY(0)', opacity: '1' },
    },
    slideInFromBottom: {
      '0%': { transform: 'translateY(100%)', opacity: '0' },
      '100%': { transform: 'translateY(0)', opacity: '1' },
    },
    slideInFromLeft: {
      '0%': { transform: 'translateX(-100%)', opacity: '0' },
      '100%': { transform: 'translateX(0)', opacity: '1' },
    },
    slideInFromRight: {
      '0%': { transform: 'translateX(100%)', opacity: '0' },
      '100%': { transform: 'translateX(0)', opacity: '1' },
    },
    
    // Scale animations
    scaleIn: {
      '0%': { transform: 'scale(0)', opacity: '0' },
      '100%': { transform: 'scale(1)', opacity: '1' },
    },
    scaleOut: {
      '0%': { transform: 'scale(1)', opacity: '1' },
      '100%': { transform: 'scale(0)', opacity: '0' },
    },
    
    // Rotate animations
    rotate: {
      '0%': { transform: 'rotate(0deg)' },
      '100%': { transform: 'rotate(360deg)' },
    },
    
    // Cyberpunk specific animations
    cyberpunk: {
      // Terminal typing
      typing: {
        '0%': { width: '0%' },
        '100%': { width: '100%' },
      },
      
      // Holographic flicker
      holographic: {
        '0%, 100%': { opacity: '1', filter: 'brightness(1)' },
        '50%': { opacity: '0.8', filter: 'brightness(1.2)' },
      },
      
      // Data stream
      dataStream: {
        '0%': { transform: 'translateY(-100%)', opacity: '0' },
        '50%': { opacity: '1' },
        '100%': { transform: 'translateY(100%)', opacity: '0' },
      },
      
      // Energy pulse
      energyPulse: {
        '0%': { 
          boxShadow: '0 0 5px rgba(6, 182, 212, 0.5)',
          transform: 'scale(1)'
        },
        '50%': { 
          boxShadow: '0 0 20px rgba(6, 182, 212, 0.8)',
          transform: 'scale(1.05)'
        },
        '100%': { 
          boxShadow: '0 0 5px rgba(6, 182, 212, 0.5)',
          transform: 'scale(1)'
        },
      },
    },
  },

  // Animation presets
  presets: {
    // Button animations
    button: {
      hover: {
        duration: '200ms',
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        properties: ['transform', 'box-shadow'],
      },
      active: {
        duration: '100ms',
        easing: 'ease-out',
        properties: ['transform'],
      },
    },
    
    // Card animations
    card: {
      hover: {
        duration: '300ms',
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        properties: ['transform', 'box-shadow'],
      },
      enter: {
        duration: '500ms',
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        properties: ['opacity', 'transform'],
      },
    },
    
    // Navigation animations
    navigation: {
      hover: {
        duration: '200ms',
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        properties: ['transform', 'color'],
      },
      active: {
        duration: '150ms',
        easing: 'ease-out',
        properties: ['transform'],
      },
    },
    
    // Terminal animations
    terminal: {
      typing: {
        duration: '2s',
        easing: 'steps(40, end)',
        properties: ['width'],
      },
      blink: {
        duration: '1s',
        easing: 'steps(2, end)',
        properties: ['opacity'],
        iterationCount: 'infinite',
      },
    },
    
    // Orb animations
    orb: {
      pulse: {
        duration: '2s',
        easing: 'ease-in-out',
        properties: ['box-shadow', 'transform'],
        iterationCount: 'infinite',
      },
      rotate: {
        duration: '10s',
        easing: 'linear',
        properties: ['transform'],
        iterationCount: 'infinite',
      },
    },
  },

  // Utility functions
  utils: {
    // Create animation string
    createAnimation: (name: string, duration: string, easing: string, iterationCount?: string) => {
      return `${name} ${duration} ${easing} ${iterationCount || ''}`.trim();
    },
    
    // Get animation preset
    getPreset: (category: string, type: string) => {
      const preset = animations.presets[category as keyof typeof animations.presets];
      if (!preset) {
        console.warn(`Animation preset "${category}" not found`);
        return animations.presets.button.hover;
      }
      
      const animation = preset[type as keyof typeof preset];
      if (!animation) {
        console.warn(`Animation type "${type}" not found in preset "${category}"`);
        return animations.presets.button.hover;
      }
      
      return animation;
    },
    
    // Generate CSS animation
    generateCSS: (name: string, _keyframes: Record<string, any>, duration: string, easing: string, iterationCount?: string) => {
      const keyframeCSS = Object.entries(_keyframes)
        .map(([percentage, properties]) => {
          const cssProperties = Object.entries(properties)
            .map(([prop, value]) => `${prop}: ${value};`)
            .join(' ');
          return `${percentage} { ${cssProperties} }`;
        })
        .join('\n');
      
      return `
        @keyframes ${name} {
          ${keyframeCSS}
        }
        
        .animate-${name} {
          animation: ${name} ${duration} ${easing} ${iterationCount || ''};
        }
      `.trim();
    },
  },
} as const;

// Animation utility functions
export const getAnimation = (name: string) => {
  const animation = animations.keyframes[name as keyof typeof animations.keyframes];
  if (!animation) {
    console.warn(`Animation "${name}" not found`);
    return animations.keyframes.fadeIn;
  }
  return animation;
};

export const getDuration = (duration: string) => {
  return animations.duration[duration as keyof typeof animations.duration] || '300ms';
};

export const getEasing = (easing: string) => {
  return animations.easing[easing as keyof typeof animations.easing] || 'ease-in-out';
};

// CSS Class Generators
export const generateAnimationClasses = () => {
  const classes: Record<string, string> = {};
  
  // Generate animation classes
  Object.entries(animations.keyframes).forEach(([name, _keyframes]) => {
    classes[`animate-${name}`] = `animation: ${name} 1s ease-in-out;`;
  });
  
  return classes;
};

export type AnimationToken = typeof animations;
export type AnimationPreset = keyof typeof animations.presets;
export type AnimationKeyframe = keyof typeof animations.keyframes; 