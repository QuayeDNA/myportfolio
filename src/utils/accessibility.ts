/**
 * Color contrast utilities for accessibility compliance
 * Ensures WCAG AA compliance (4.5:1 for normal text, 3:1 for large text)
 */

// Color contrast calculation utility
export const getContrastRatio = (color1: string, color2: string): number => {
  // Simple implementation - in production, use a proper color library
  // This is a basic approximation
  const getLuminance = (hex: string): number => {
    const rgb = hex
      .replace("#", "")
      .match(/.{2}/g)
      ?.map((x) => parseInt(x, 16)) || [0, 0, 0];
    const [r, g, b] = rgb.map((c) => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const lum1 = getLuminance(color1);
  const lum2 = getLuminance(color2);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);

  return (brightest + 0.05) / (darkest + 0.05);
};

// High contrast color palette for better accessibility
export const accessibleColors = {
  // Primary colors with good contrast on dark backgrounds
  primary: "#22c55e", // green-500 - good contrast on dark
  primaryLight: "#4ade80", // green-400
  primaryDark: "#16a34a", // green-600

  // Text colors
  text: "#ffffff", // white
  textSecondary: "#e5e7eb", // gray-200
  textMuted: "#9ca3af", // gray-400

  // Background colors
  background: "#111827", // gray-900
  backgroundSecondary: "#1f2937", // gray-800
  backgroundTertiary: "#374151", // gray-700

  // Status colors with good contrast
  success: "#22c55e", // green-500
  warning: "#f59e0b", // amber-500
  error: "#ef4444", // red-500
  info: "#3b82f6", // blue-500
} as const;

// Focus ring utility for interactive elements
export const focusRing =
  "focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-gray-900";

// High contrast mode hook (for future implementation)
export const useHighContrast = () => {
  // Check for user's high contrast preference
  const prefersHighContrast = window.matchMedia(
    "(prefers-contrast: high)"
  ).matches;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  return {
    prefersHighContrast,
    prefersReducedMotion,
    // Could return adjusted color schemes based on preferences
  };
};
