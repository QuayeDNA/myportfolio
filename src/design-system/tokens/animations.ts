// Professional Animation System
export const animations = {
  // Easing Functions
  easing: {
    // Standard easing curves
    linear: 'linear',
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',

    // Custom cubic-bezier curves for professional feel
    smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',           // Material Design standard
    snappy: 'cubic-bezier(0.4, 0, 0.6, 1)',           // Quick and responsive
    gentle: 'cubic-bezier(0.25, 0.8, 0.25, 1)',       // Smooth and elegant
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)', // Playful bounce
    elastic: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)', // Spring-like
    
    // Entrance animations
    entrance: 'cubic-bezier(0.0, 0.0, 0.2, 1)',       // Fade in smoothly
    
    // Exit animations
    exit: 'cubic-bezier(0.4, 0.0, 1, 1)',             // Fade out quickly
    
    // Interactive elements
    interactive: 'cubic-bezier(0.34, 1.56, 0.64, 1)', // Button hovers
  },

  // Duration tokens
  duration: {
    instant: '0ms',
    fast: '150ms',         // Quick feedback (hover states)
    normal: '250ms',       // Standard transitions
    slow: '400ms',         // Complex animations
    slower: '600ms',       // Page transitions
    slowest: '800ms',      // Large layout changes
  },

  // Common keyframe animations
  keyframes: {
    // Fade animations
    fadeIn: {
      from: { opacity: 0 },
      to: { opacity: 1 },
    },
    fadeOut: {
      from: { opacity: 1 },
      to: { opacity: 0 },
    },
    fadeInUp: {
      from: { opacity: 0, transform: 'translateY(20px)' },
      to: { opacity: 1, transform: 'translateY(0)' },
    },
    fadeInDown: {
      from: { opacity: 0, transform: 'translateY(-20px)' },
      to: { opacity: 1, transform: 'translateY(0)' },
    },

    // Scale animations
    scaleIn: {
      from: { opacity: 0, transform: 'scale(0.9)' },
      to: { opacity: 1, transform: 'scale(1)' },
    },
    scaleOut: {
      from: { opacity: 1, transform: 'scale(1)' },
      to: { opacity: 0, transform: 'scale(0.9)' },
    },

    // Slide animations
    slideInLeft: {
      from: { opacity: 0, transform: 'translateX(-100%)' },
      to: { opacity: 1, transform: 'translateX(0)' },
    },
    slideInRight: {
      from: { opacity: 0, transform: 'translateX(100%)' },
      to: { opacity: 1, transform: 'translateX(0)' },
    },
    slideInUp: {
      from: { opacity: 0, transform: 'translateY(100%)' },
      to: { opacity: 1, transform: 'translateY(0)' },
    },
    slideInDown: {
      from: { opacity: 0, transform: 'translateY(-100%)' },
      to: { opacity: 1, transform: 'translateY(0)' },
    },

    // Rotation animations
    spin: {
      from: { transform: 'rotate(0deg)' },
      to: { transform: 'rotate(360deg)' },
    },
    spinReverse: {
      from: { transform: 'rotate(360deg)' },
      to: { transform: 'rotate(0deg)' },
    },

    // Pulse animation
    pulse: {
      '0%, 100%': { opacity: 1 },
      '50%': { opacity: 0.5 },
    },

    // Float animation for subtle movement
    float: {
      '0%, 100%': { transform: 'translateY(0px)' },
      '50%': { transform: 'translateY(-10px)' },
    },

    // Shake animation for error states
    shake: {
      '0%, 100%': { transform: 'translateX(0)' },
      '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-2px)' },
      '20%, 40%, 60%, 80%': { transform: 'translateX(2px)' },
    },

    // Bounce animation
    bounce: {
      '0%, 20%, 53%, 80%, 100%': { transform: 'translate3d(0, 0, 0)' },
      '40%, 43%': { transform: 'translate3d(0, -30px, 0)' },
      '70%': { transform: 'translate3d(0, -15px, 0)' },
      '90%': { transform: 'translate3d(0, -4px, 0)' },
    },

    // Gradient animation for loading states
    shimmer: {
      '0%': { backgroundPosition: '-200px 0' },
      '100%': { backgroundPosition: 'calc(200px + 100%) 0' },
    },
  },

  // Pre-composed animation classes
  presets: {
    // Entrance animations
    entrance: {
      fadeIn: {
        animation: 'fadeIn 400ms cubic-bezier(0.0, 0.0, 0.2, 1) forwards',
      },
      slideUp: {
        animation: 'fadeInUp 400ms cubic-bezier(0.0, 0.0, 0.2, 1) forwards',
      },
      scaleIn: {
        animation: 'scaleIn 300ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
      },
    },

    // Hover animations
    hover: {
      lift: {
        transition: 'all 250ms cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        },
      },
      scale: {
        transition: 'all 150ms cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'scale(1.05)',
        },
      },
      glow: {
        transition: 'all 250ms cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          boxShadow: '0 0 20px rgba(37, 99, 235, 0.3)',
        },
      },
    },

    // Loading animations
    loading: {
      spin: {
        animation: 'spin 1s linear infinite',
      },
      pulse: {
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      shimmer: {
        background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
        backgroundSize: '200px 100%',
        animation: 'shimmer 1.5s infinite',
      },
    },

    // Feedback animations
    feedback: {
      shake: {
        animation: 'shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97)',
      },
      bounce: {
        animation: 'bounce 1s cubic-bezier(0.28, 0.84, 0.42, 1)',
      },
    },

    // Continuous animations
    continuous: {
      float: {
        animation: 'float 3s ease-in-out infinite',
      },
      rotate: {
        animation: 'spin 8s linear infinite',
      },
    },
  },

  // Stagger delays for list animations
  stagger: {
    children: {
      delay50: '50ms',
      delay100: '100ms',
      delay150: '150ms',
      delay200: '200ms',
    },
  },
} as const;

export type AnimationTokens = typeof animations;
