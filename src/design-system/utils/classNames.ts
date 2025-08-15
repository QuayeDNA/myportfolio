import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to merge class names with Tailwind CSS
 * Uses clsx for conditional classes and tailwind-merge to handle conflicts
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Utility to create variant-based class names
 */
export function createVariants<T extends Record<string, string>>(
  baseClasses: string,
  variants: T
): T & { base: string } {
  return {
    base: baseClasses,
    ...variants,
  };
}

/**
 * Utility to conditionally apply classes based on state
 */
export function conditionalClasses(
  condition: boolean,
  trueClasses: string,
  falseClasses: string = ''
): string {
  return condition ? trueClasses : falseClasses;
}

/**
 * Utility to apply focus-visible styles for accessibility
 */
export function focusVisible(classes: string = ''): string {
  return cn(
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    classes
  );
}

/**
 * Utility for interactive states (hover, focus, active)
 */
export function interactiveStates(
  hoverClasses: string = '',
  focusClasses: string = '',
  activeClasses: string = ''
): string {
  return cn(
    hoverClasses && `hover:${hoverClasses}`,
    focusClasses && `focus:${focusClasses}`,
    activeClasses && `active:${activeClasses}`
  );
}
