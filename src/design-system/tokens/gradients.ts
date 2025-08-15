// Professional Gradient System
export const gradients = {
  // Brand gradients
  brand: {
    primary: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
    secondary: 'linear-gradient(135deg, #7c3aed 0%, #6b21a8 100%)',
    hero: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #7c3aed 100%)',
    accent: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
  },

  // Semantic gradients
  semantic: {
    success: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
    warning: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
    error: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
    info: 'linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%)',
  },

  // Neutral gradients
  neutral: {
    light: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
    medium: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
    dark: 'linear-gradient(135deg, #334155 0%, #1e293b 100%)',
    darkest: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
  },

  // Glass morphism gradients
  glass: {
    light: 'linear-gradient(135deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.1) 100%)',
    medium: 'linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 100%)',
    dark: 'linear-gradient(135deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.1) 100%)',
    blur: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  },

  // Overlay gradients
  overlay: {
    light: 'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.8) 100%)',
    medium: 'linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.5) 100%)',
    dark: 'linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.8) 100%)',
    darkest: 'linear-gradient(180deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.9) 100%)',
  },

  // Directional gradients
  directional: {
    // Horizontal gradients
    horizontal: {
      brand: 'linear-gradient(90deg, #2563eb 0%, #7c3aed 100%)',
      neutral: 'linear-gradient(90deg, #f8fafc 0%, #e2e8f0 100%)',
      warm: 'linear-gradient(90deg, #f59e0b 0%, #ef4444 100%)',
      cool: 'linear-gradient(90deg, #0ea5e9 0%, #059669 100%)',
    },

    // Vertical gradients
    vertical: {
      brand: 'linear-gradient(180deg, #2563eb 0%, #7c3aed 100%)',
      neutral: 'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)',
      fade: 'linear-gradient(180deg, rgba(37, 99, 235, 1) 0%, rgba(37, 99, 235, 0) 100%)',
    },

    // Radial gradients
    radial: {
      brand: 'radial-gradient(circle at center, #2563eb 0%, #7c3aed 70%)',
      spotlight: 'radial-gradient(circle at center, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 70%)',
      glow: 'radial-gradient(circle at center, rgba(37, 99, 235, 0.3) 0%, rgba(37, 99, 235, 0) 70%)',
    },
  },

  // Special effect gradients
  effects: {
    // Shimmer gradient for loading states
    shimmer: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.4) 50%, transparent 100%)',
    
    // Rainbow gradient for special occasions
    rainbow: 'linear-gradient(90deg, #ff0000 0%, #ff8000 14%, #ffff00 28%, #80ff00 42%, #00ff00 57%, #00ff80 71%, #00ffff 85%, #0080ff 100%)',
    
    // Sunset gradient
    sunset: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%)',
    
    // Ocean gradient
    ocean: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    
    // Forest gradient
    forest: 'linear-gradient(135deg, #134e5e 0%, #71b280 100%)',
    
    // Cosmic gradient
    cosmic: 'linear-gradient(135deg, #667db6 0%, #0082c8 25%, #0082c8 50%, #667db6 100%)',
  },

  // Text gradients (for gradient text effects)
  text: {
    brand: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
    gold: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
    silver: 'linear-gradient(135deg, #e5e7eb 0%, #9ca3af 100%)',
    rainbow: 'linear-gradient(90deg, #ff0000 0%, #ff8000 16%, #ffff00 33%, #80ff00 50%, #00ff00 66%, #00ff80 83%, #00ffff 100%)',
  },

  // Mesh gradients (complex multi-color gradients)
  mesh: {
    creative: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%)',
    professional: 'linear-gradient(135deg, #2563eb 0%, #1e40af 25%, #7c3aed 50%, #5b21b6 75%, #2563eb 100%)',
    warm: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 25%, #ffecd2 50%, #fcb69f 75%, #ff9a9e 100%)',
    cool: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 25%, #d299c2 50%, #fef9d7 75%, #a8edea 100%)',
  },
} as const;

export type GradientTokens = typeof gradients;
