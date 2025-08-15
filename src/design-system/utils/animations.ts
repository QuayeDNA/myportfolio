import { animations } from '../tokens/animations';

/**
 * Create CSS animation variants for components
 */
export function createAnimationVariants(
  animationName: keyof typeof animations,
  variants: Record<string, string>
) {
  const baseAnimation = animations[animationName];
  
  return Object.entries(variants).reduce((acc, [key, modifiers]) => {
    acc[key] = `${baseAnimation} ${modifiers}`;
    return acc;
  }, {} as Record<string, string>);
}

/**
 * Create CSS transition with easing
 */
export function createTransition(
  properties: string | string[],
  duration: string = '0.2s',
  easing: string = 'ease-out'
): string {
  const props = Array.isArray(properties) ? properties.join(', ') : properties;
  return `${props} ${duration} ${easing}`;
}

/**
 * Create CSS keyframes
 */
export function createKeyframes(name: string, keyframes: Record<string, Record<string, string>>): string {
  const keyframeRules = Object.entries(keyframes)
    .map(([percentage, styles]) => {
      const styleRules = Object.entries(styles)
        .map(([property, value]) => `${property}: ${value}`)
        .join('; ');
      return `${percentage} { ${styleRules} }`;
    })
    .join(' ');

  return `@keyframes ${name} { ${keyframeRules} }`;
}

/**
 * Animation presets for common UI patterns
 */
export const animationPresets = {
  // Entrance animations
  fadeIn: 'animate-in fade-in duration-200',
  slideInFromTop: 'animate-in slide-in-from-top-2 duration-300',
  slideInFromBottom: 'animate-in slide-in-from-bottom-2 duration-300',
  slideInFromLeft: 'animate-in slide-in-from-left-2 duration-300',
  slideInFromRight: 'animate-in slide-in-from-right-2 duration-300',
  scaleIn: 'animate-in zoom-in-95 duration-200',
  
  // Exit animations
  fadeOut: 'animate-out fade-out duration-200',
  slideOutToTop: 'animate-out slide-out-to-top-2 duration-300',
  slideOutToBottom: 'animate-out slide-out-to-bottom-2 duration-300',
  slideOutToLeft: 'animate-out slide-out-to-left-2 duration-300',
  slideOutToRight: 'animate-out slide-out-to-right-2 duration-300',
  scaleOut: 'animate-out zoom-out-95 duration-200',
  
  // Continuous animations
  pulse: 'animate-pulse',
  spin: 'animate-spin',
  bounce: 'animate-bounce',
  ping: 'animate-ping',
  
  // Hover animations
  hoverScale: 'hover:scale-105 transition-transform duration-200',
  hoverLift: 'hover:-translate-y-1 hover:shadow-lg transition-all duration-200',
  hoverGlow: 'hover:shadow-glow transition-shadow duration-200',
};

/**
 * Animation timing functions
 */
export const easings = {
  linear: 'linear',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  
  // Custom cubic-bezier curves
  easeInQuart: 'cubic-bezier(0.5, 0, 0.75, 0)',
  easeOutQuart: 'cubic-bezier(0.25, 1, 0.5, 1)',
  easeInOutQuart: 'cubic-bezier(0.76, 0, 0.24, 1)',
  
  easeInBack: 'cubic-bezier(0.36, 0, 0.66, -0.56)',
  easeOutBack: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  easeInOutBack: 'cubic-bezier(0.68, -0.6, 0.32, 1.6)',
};

/**
 * Duration presets
 */
export const durations = {
  instant: '0ms',
  fast: '150ms',
  normal: '200ms',
  slow: '300ms',
  slower: '500ms',
  slowest: '1000ms',
};
