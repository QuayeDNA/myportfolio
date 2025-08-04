// Animation Utilities
import { animations } from '../tokens/animations';

/**
 * Get animation duration class
 */
export function getAnimationDuration(duration: keyof typeof animations.durations) {
  return `duration-${animations.durations[duration]}`;
}

/**
 * Get animation easing class
 */
export function getAnimationEasing(easing: keyof typeof animations.easing) {
  return `ease-${animations.easing[easing]}`;
}

/**
 * Get animation delay class
 */
export function getAnimationDelay(delay: number) {
  return `delay-${delay}`;
}

/**
 * Create animation class string
 */
export function createAnimationClass(
  duration: keyof typeof animations.durations = 'normal',
  easing: keyof typeof animations.easing = 'out',
  delay: number = 0
) {
  return `${getAnimationDuration(duration)} ${getAnimationEasing(easing)} ${getAnimationDelay(delay)}`;
}

/**
 * Get keyframe animation class
 */
export function getKeyframeClass(keyframe: keyof typeof animations.keyframes) {
  return `animate-${keyframe}`;
}

/**
 * Create custom animation with CSS variables
 */
export function createCustomAnimation(
  duration: number,
  easing: string,
  delay: number = 0
) {
  return {
    animationDuration: `${duration}ms`,
    animationTimingFunction: easing,
    animationDelay: `${delay}ms`,
  };
}

/**
 * Get animation preset for component
 */
export function getAnimationPreset(component: keyof typeof animations.presets) {
  return animations.presets[component];
} 