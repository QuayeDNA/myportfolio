// Class Name Utilities

/**
 * Utility function to merge CSS classes
 * Simple implementation without external dependencies
 */
export function cn(...inputs: (string | boolean | undefined | null)[]) {
  return inputs.filter(Boolean).join(' ');
}

/**
 * Utility function to conditionally apply classes
 */
export function classNames(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ');
}

/**
 * Utility function to create variant classes
 */
export function createVariantClasses<T extends Record<string, string>>(
  base: string,
  variants: T,
  variant?: keyof T
) {
  return cn(base, variant && variants[variant]);
}

/**
 * Utility function to create responsive classes
 */
export function responsiveClasses(
  base: string,
  sm?: string,
  md?: string,
  lg?: string,
  xl?: string
) {
  return cn(
    base,
    sm && `sm:${sm}`,
    md && `md:${md}`,
    lg && `lg:${lg}`,
    xl && `xl:${xl}`
  );
} 