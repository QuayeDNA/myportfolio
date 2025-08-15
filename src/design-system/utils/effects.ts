import { gradients } from '../tokens/gradients';
import { shadows } from '../tokens/shadows';

// Type aliases for effect parameters
type BlurSize = 'sm' | 'md' | 'lg' | 'xl';
type GlowIntensity = 'sm' | 'md' | 'lg' | 'xl';
type NeonIntensity = 'low' | 'medium' | 'high';
type FrostedBlur = 'sm' | 'md' | 'lg';
type ShadowLevel = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/**
 * Apply glass morphism effect
 */
export function applyGlassEffect(
  opacity: number = 0.1,
  blur: BlurSize = 'md',
  borderOpacity: number = 0.2
): string {
  const blurValues = {
    sm: 'backdrop-blur-sm',
    md: 'backdrop-blur-md',
    lg: 'backdrop-blur-lg',
    xl: 'backdrop-blur-xl',
  };

  return [
    `bg-white/${Math.round(opacity * 100)}`,
    blurValues[blur] || blurValues.md,
    `border border-white/${Math.round(borderOpacity * 100)}`,
    'shadow-lg',
  ].join(' ');
}

/**
 * Apply gradient background
 */
export function applyGradient(
  gradientName: keyof typeof gradients,
  direction: 'to-r' | 'to-l' | 'to-t' | 'to-b' | 'to-br' | 'to-bl' | 'to-tr' | 'to-tl' = 'to-br'
): string {
  return `bg-gradient-${direction} ${gradients[gradientName]}`;
}

/**
 * Apply glow effect
 */
export function applyGlow(
  color: string = 'primary-500',
  intensity: GlowIntensity = 'md'
): string {
  const intensities = {
    sm: '2px',
    md: '4px',
    lg: '8px',
    xl: '16px',
  };

  return `shadow-${color}/${intensities[intensity]} drop-shadow-glow-${intensity}`;
}

/**
 * Apply neon effect
 */
export function applyNeonEffect(
  color: string = 'primary-500',
  intensity: NeonIntensity = 'medium'
): string {
  const intensityMaps = {
    low: {
      shadow: 'shadow-sm',
      glow: '10',
      border: '1',
    },
    medium: {
      shadow: 'shadow-md',
      glow: '20',
      border: '2',
    },
    high: {
      shadow: 'shadow-lg',
      glow: '30',
      border: '3',
    },
  };

  const config = intensityMaps[intensity];
  
  return [
    `border-${config.border} border-${color}`,
    `${config.shadow} shadow-${color}/${config.glow}`,
    `bg-${color}/5`,
  ].join(' ');
}

/**
 * Apply frosted glass effect
 */
export function applyFrostedGlass(
  opacity: number = 0.8,
  blur: FrostedBlur = 'md',
  tint: string = 'white'
): string {
  const blurValues = {
    sm: 'backdrop-blur-sm',
    md: 'backdrop-blur-md',
    lg: 'backdrop-blur-lg',
  };

  return [
    `bg-${tint}/${Math.round(opacity * 100)}`,
    blurValues[blur],
    'backdrop-saturate-150',
    'border border-white/20',
  ].join(' ');
}

/**
 * Apply surface elevation
 */
export function applySurfaceElevation(
  level: ShadowLevel,
  interactive: boolean = false
): string {
  const baseShadow = shadows[level] as string;
  
  if (interactive) {
    // Find next elevation level for hover
    const levels: ShadowLevel[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];
    const currentIndex = levels.indexOf(level);
    const nextLevel = levels[Math.min(currentIndex + 1, levels.length - 1)];
    const hoverShadow = shadows[nextLevel] as string;
    
    return `shadow-[${baseShadow}] hover:shadow-[${hoverShadow}] transition-shadow duration-200`;
  }
  
  return `shadow-[${baseShadow}]`;
}

/**
 * Create custom gradient
 */
export function createCustomGradient(
  colors: string[],
  direction: string = 'to-br',
  stops?: number[]
): string {
  if (stops && stops.length === colors.length) {
    const colorStops = colors.map((color, index) => `${color} ${stops[index]}%`).join(', ');
    return `bg-gradient-${direction} ${colorStops}`;
  }
  
  return `bg-gradient-${direction} ${colors.join(' ')}`;
}

/**
 * Apply text effects
 */
export const textEffects = {
  /**
   * Apply gradient text effect
   */
  gradient: (gradientName: keyof typeof gradients) => 
    `bg-gradient-to-r ${gradients[gradientName]} bg-clip-text text-transparent`,
  
  /**
   * Apply glow text effect
   */
  glow: (color: string = 'primary-500', intensity: 'sm' | 'md' | 'lg' = 'md') => {
    const intensities = {
      sm: 'drop-shadow-sm',
      md: 'drop-shadow-md',
      lg: 'drop-shadow-lg',
    };
    return `text-${color} ${intensities[intensity]}`;
  },
  
  /**
   * Apply outline text effect
   */
  outline: (color: string = 'black', width: '1' | '2' | '4' = '1') => 
    `text-transparent [-webkit-text-stroke:${width}px_${color}]`,
};

/**
 * Border effects
 */
export const borderEffects = {
  /**
   * Animated gradient border
   */
  animatedGradient: (gradientName: keyof typeof gradients) =>
    `bg-gradient-to-r ${gradients[gradientName]} bg-[length:200%_200%] animate-gradient-shift`,
  
  /**
   * Glowing border
   */
  glow: (color: string = 'primary-500', intensity: 'sm' | 'md' | 'lg' = 'md') => {
    const intensities = {
      sm: '1px',
      md: '2px', 
      lg: '4px',
    };
    return `border border-${color} shadow-[0_0_${intensities[intensity]}_${color}]`;
  },
};
