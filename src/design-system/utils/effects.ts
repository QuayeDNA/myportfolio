// Visual Effects Utilities
import { colors, gradients, shadows } from '../tokens';

/**
 * Create glow effect styles
 */
export function createGlowEffect(color: keyof typeof colors.cyberpunk.neon, intensity: 'low' | 'medium' | 'high' = 'medium') {
  const intensityMap = {
    low: '10',
    medium: '25',
    high: '50'
  };
  
  return {
    boxShadow: `0 0 20px ${colors.cyberpunk.neon[color]}/${intensityMap[intensity]}`,
    textShadow: `0 0 10px ${colors.cyberpunk.neon[color]}/${intensityMap[intensity]}`
  };
}

/**
 * Create holographic effect styles
 */
export function createHolographicEffect() {
  return {
    background: gradients.cyberpunk.holographic,
    border: `1px solid ${colors.cyberpunk.neon.cyan}`,
    boxShadow: shadows.cyberpunk.holographic,
    position: 'relative' as const,
    overflow: 'hidden' as const
  };
}

/**
 * Create energy effect styles
 */
export function createEnergyEffect() {
  return {
    background: gradients.cyberpunk.energy,
    border: `1px solid ${colors.cyberpunk.neon.orange}`,
    boxShadow: shadows.cyberpunk.energy,
    position: 'relative' as const,
    overflow: 'hidden' as const
  };
}

/**
 * Create glitch effect styles
 */
export function createGlitchEffect() {
  return {
    position: 'relative' as const,
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'inherit',
      animation: 'glitch 0.3s infinite'
    }
  };
}

/**
 * Create scan line effect styles
 */
export function createScanLineEffect() {
  return {
    position: 'relative' as const,
    overflow: 'hidden' as const,
    '&::after': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '2px',
      background: colors.cyberpunk.neon.cyan,
      animation: 'scan 2s linear infinite'
    }
  };
}

/**
 * Create pulse effect styles
 */
export function createPulseEffect(color: keyof typeof colors.cyberpunk.neon) {
  return {
    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
    boxShadow: `0 0 20px ${colors.cyberpunk.neon[color]}/25`
  };
}

/**
 * Create floating effect styles
 */
export function createFloatingEffect() {
  return {
    animation: 'float 3s ease-in-out infinite'
  };
}

/**
 * Create typing effect styles
 */
export function createTypingEffect() {
  return {
    borderRight: `2px solid ${colors.cyberpunk.neon.green}`,
    animation: 'typing 1s steps(40, end), blink-caret 0.75s step-end infinite'
  };
}

/**
 * Create matrix rain effect styles
 */
export function createMatrixRainEffect() {
  return {
    position: 'relative' as const,
    overflow: 'hidden' as const,
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(transparent, rgba(0, 255, 0, 0.1), transparent)',
      animation: 'matrix-rain 2s linear infinite'
    }
  };
} 