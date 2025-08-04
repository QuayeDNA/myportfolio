// Theme Configuration for Cyberpunk/Futuristic Design System

import { colors, gradients, zoneColors } from './tokens/colors';
import { typography } from './tokens/typography';
import { spacing } from './tokens/spacing';
import { animations } from './tokens/animations';
import { shadows } from './tokens/shadows';
import { borders } from './tokens/borders';

export const theme = {
  // Core design tokens
  colors,
  gradients,
  zoneColors,
  typography,
  spacing,
  animations,
  shadows,
  borders,

  // Theme modes
  modes: {
    light: {
      background: {
        primary: '#ffffff',
        secondary: '#f8fafc',
        tertiary: '#f1f5f9',
      },
      text: {
        primary: '#0f172a',
        secondary: '#334155',
        tertiary: '#64748b',
      },
      border: {
        primary: 'rgba(15, 23, 42, 0.1)',
        secondary: 'rgba(15, 23, 42, 0.05)',
      },
    },
    dark: {
      background: {
        primary: '#0f172a',
        secondary: '#1e293b',
        tertiary: '#334155',
      },
      text: {
        primary: '#ffffff',
        secondary: '#e2e8f0',
        tertiary: '#94a3b8',
      },
      border: {
        primary: 'rgba(148, 163, 184, 0.2)',
        secondary: 'rgba(148, 163, 184, 0.1)',
      },
    },
  },

  // Component themes
  components: {
    // Button themes
    button: {
      primary: {
        background: gradients.component.button.primary,
        text: '#ffffff',
        border: borders.component.button.default,
        shadow: shadows.component.button.default,
        hover: {
          background: gradients.component.button.primary,
          shadow: shadows.component.button.hover,
          transform: 'scale(1.02)',
        },
        active: {
          shadow: shadows.component.button.active,
          transform: 'scale(0.98)',
        },
      },
      secondary: {
        background: gradients.component.button.secondary,
        text: '#ffffff',
        border: borders.component.button.default,
        shadow: shadows.component.button.default,
        hover: {
          background: gradients.component.button.secondary,
          shadow: shadows.component.button.hover,
          transform: 'scale(1.02)',
        },
        active: {
          shadow: shadows.component.button.active,
          transform: 'scale(0.98)',
        },
      },
      accent: {
        background: gradients.component.button.accent,
        text: '#ffffff',
        border: borders.component.button.default,
        shadow: shadows.component.button.default,
        hover: {
          background: gradients.component.button.accent,
          shadow: shadows.component.button.hover,
          transform: 'scale(1.02)',
        },
        active: {
          shadow: shadows.component.button.active,
          transform: 'scale(0.98)',
        },
      },
      danger: {
        background: gradients.component.button.danger,
        text: '#ffffff',
        border: borders.component.button.default,
        shadow: shadows.component.button.default,
        hover: {
          background: gradients.component.button.danger,
          shadow: shadows.component.button.hover,
          transform: 'scale(1.02)',
        },
        active: {
          shadow: shadows.component.button.active,
          transform: 'scale(0.98)',
        },
      },
    },

    // Card themes
    card: {
      default: {
        background: gradients.component.card.default,
        border: borders.component.card.default,
        shadow: shadows.component.card.default,
        hover: {
          background: gradients.component.card.hover,
          border: borders.component.card.hover,
          shadow: shadows.component.card.hover,
          transform: 'translateY(-2px)',
        },
        active: {
          background: gradients.component.card.active,
          border: borders.component.card.active,
          shadow: shadows.component.card.active,
        },
      },
      elevated: {
        background: gradients.component.card.elevated,
        border: borders.component.card.default,
        shadow: shadows.component.card.elevated,
        hover: {
          background: gradients.component.card.elevated,
          border: borders.component.card.hover,
          shadow: shadows.component.card.elevated,
          transform: 'translateY(-4px)',
        },
      },
    },

    // Navigation themes
    navigation: {
      default: {
        background: gradients.component.navigation.default,
        border: borders.component.navigation.default,
        shadow: shadows.component.navigation.default,
        hover: {
          background: gradients.component.navigation.hover,
          border: borders.component.navigation.hover,
          shadow: shadows.component.navigation.hover,
        },
        active: {
          background: gradients.component.navigation.active,
          border: borders.component.navigation.active,
          shadow: shadows.component.navigation.active,
        },
      },
    },

    // Panel themes
    panel: {
      default: {
        background: gradients.component.panel.default,
        border: borders.component.panel.default,
        shadow: shadows.component.panel.default,
        hover: {
          background: gradients.component.panel.hover,
          border: borders.component.panel.hover,
          shadow: shadows.component.panel.hover,
        },
        elevated: {
          background: gradients.component.panel.elevated,
          border: borders.component.panel.elevated,
          shadow: shadows.component.panel.elevated,
        },
      },
    },

    // Terminal themes
    terminal: {
      default: {
        background: gradients.component.terminal.default,
        border: borders.component.terminal.default,
        shadow: shadows.component.terminal.default,
        text: colors.cyberpunk.text.primary,
        active: {
          background: gradients.component.terminal.active,
          border: borders.component.terminal.active,
          shadow: shadows.component.terminal.active,
        },
        glow: {
          background: gradients.component.terminal.glow,
          border: borders.component.terminal.glow,
          shadow: shadows.component.terminal.glow,
        },
      },
    },

    // Orb themes
    orb: {
      default: {
        background: gradients.component.orb.default,
        border: borders.component.orb.default,
        shadow: shadows.component.orb.default,
        hover: {
          background: gradients.component.orb.hover,
          border: borders.component.orb.hover,
          shadow: shadows.component.orb.hover,
          transform: 'scale(1.05)',
        },
        active: {
          background: gradients.component.orb.active,
          border: borders.component.orb.active,
          shadow: shadows.component.orb.active,
          transform: 'scale(0.95)',
        },
      },
    },
  },

  // Zone-specific themes
  zones: {
    command: {
      primary: zoneColors.command.primary,
      secondary: zoneColors.command.secondary,
      gradient: gradients.zone.command.primary,
      background: gradients.zone.command.background,
      glow: gradients.zone.command.glow,
      shadow: shadows.glow.cyan.medium,
      border: borders.colors.cyan.medium,
    },
    development: {
      primary: zoneColors.development.primary,
      secondary: zoneColors.development.secondary,
      gradient: gradients.zone.development.primary,
      background: gradients.zone.development.background,
      glow: gradients.zone.development.glow,
      shadow: shadows.glow.green.medium,
      border: borders.colors.green.medium,
    },
    design: {
      primary: zoneColors.design.primary,
      secondary: zoneColors.design.secondary,
      gradient: gradients.zone.design.primary,
      background: gradients.zone.design.background,
      glow: gradients.zone.design.glow,
      shadow: shadows.glow.purple.medium,
      border: borders.colors.purple.medium,
    },
    gamedev: {
      primary: zoneColors.gamedev.primary,
      secondary: zoneColors.gamedev.secondary,
      gradient: gradients.zone.gamedev.primary,
      background: gradients.zone.gamedev.background,
      glow: gradients.zone.gamedev.glow,
      shadow: shadows.glow.orange.medium,
      border: borders.colors.orange.medium,
    },
  },

  // Utility functions
  utils: {
    // Get component theme
    getComponentTheme: (component: string, variant: string) => {
      const componentTheme = theme.components[component as keyof typeof theme.components];
      if (!componentTheme) {
        console.warn(`Component theme "${component}" not found`);
        return theme.components.card.default;
      }
      
      const variantTheme = componentTheme[variant as keyof typeof componentTheme];
      if (!variantTheme) {
        console.warn(`Theme variant "${variant}" not found for component "${component}"`);
        return theme.components.card.default;
      }
      
      return variantTheme;
    },

    // Get zone theme
    getZoneTheme: (zone: string) => {
      const zoneTheme = theme.zones[zone as keyof typeof theme.zones];
      if (!zoneTheme) {
        console.warn(`Zone theme "${zone}" not found`);
        return theme.zones.command;
      }
      
      return zoneTheme;
    },

    // Create CSS variables
    createCSSVariables: () => {
      const variables: Record<string, string> = {};
      
      // Color variables
      Object.entries(colors.cyberpunk.neon).forEach(([name, value]) => {
        variables[`--color-cyberpunk-${name}`] = value;
      });
      
      // Spacing variables
      Object.entries(spacing).forEach(([name, value]) => {
        if (typeof value === 'string') {
          variables[`--spacing-${name}`] = value;
        }
      });
      
      // Typography variables
      Object.entries(typography.fontSize).forEach(([name, value]) => {
        variables[`--font-size-${name}`] = value;
      });
      
      return variables;
    },

    // Generate theme CSS
    generateThemeCSS: () => {
      const variables = theme.utils.createCSSVariables();
      const cssVariables = Object.entries(variables)
        .map(([name, value]) => `${name}: ${value};`)
        .join('\n  ');
      
      return `
        :root {
          ${cssVariables}
        }
      `.trim();
    },
  },
} as const;

// Theme utility functions
export const getTheme = (path: string) => {
  const keys = path.split('.');
  let current: any = theme;
  
  for (const key of keys) {
    if (current[key] === undefined) {
      console.warn(`Theme path "${path}" not found`);
      return theme.components.card.default;
    }
    current = current[key];
  }
  
  return current;
};

export type Theme = typeof theme;
export type ComponentTheme = keyof typeof theme.components;
export type ZoneTheme = keyof typeof theme.zones; 