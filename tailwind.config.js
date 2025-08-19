import { colors, spacing, typography, shadows } from './tailwind.tokens.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Use design system font families
      fontFamily: {
        ...typography.fontFamily,
      },
      
      // Use design system colors
      colors: {
        ...colors,
      },
      
      // Use design system spacing
      spacing: {
        ...spacing,
      },
      
      // Use design system font sizes
      fontSize: {
        ...typography.fontSize,
      },
      
      // Use design system font weights
      fontWeight: {
        ...typography.fontWeight,
      },
      
      // Use design system line heights
      lineHeight: {
        ...typography.lineHeight,
      },
      
      // Use design system shadows
      boxShadow: {
        ...shadows,
      },
      
      // Custom keyframes from original config
      keyframes: {
        'gradient-shift': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        'fade-in-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(10px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        'fade-in-down': {
          '0%': {
            opacity: '0',
            transform: 'translateY(-10px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
      
      // Animation names
      animation: {
        'gradient-shift': 'gradient-shift 3s ease infinite',
        'fade-in-up': 'fade-in-up 0.5s ease-out',
        'fade-in-down': 'fade-in-down 0.5s ease-out',
      },
    },
  },
  plugins: [],
}

