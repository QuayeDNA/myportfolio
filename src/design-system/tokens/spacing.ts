// Spacing System - Based on 4px grid system
export const spacing = {
  // Base spacing values (using rem for scalability)
  px: '1px',
  0: '0',
  0.5: '0.125rem',    // 2px
  1: '0.25rem',       // 4px
  1.5: '0.375rem',    // 6px
  2: '0.5rem',        // 8px
  2.5: '0.625rem',    // 10px
  3: '0.75rem',       // 12px
  3.5: '0.875rem',    // 14px
  4: '1rem',          // 16px
  5: '1.25rem',       // 20px
  6: '1.5rem',        // 24px
  7: '1.75rem',       // 28px
  8: '2rem',          // 32px
  9: '2.25rem',       // 36px
  10: '2.5rem',       // 40px
  11: '2.75rem',      // 44px
  12: '3rem',         // 48px
  14: '3.5rem',       // 56px
  16: '4rem',         // 64px
  20: '5rem',         // 80px
  24: '6rem',         // 96px
  28: '7rem',         // 112px
  32: '8rem',         // 128px
  36: '9rem',         // 144px
  40: '10rem',        // 160px
  44: '11rem',        // 176px
  48: '12rem',        // 192px
  52: '13rem',        // 208px
  56: '14rem',        // 224px
  60: '15rem',        // 240px
  64: '16rem',        // 256px
  72: '18rem',        // 288px
  80: '20rem',        // 320px
  96: '24rem',        // 384px

  // Semantic spacing for common use cases
  semantic: {
    // Component internal spacing
    component: {
      xs: '0.25rem',    // 4px - tight internal spacing
      sm: '0.5rem',     // 8px - small internal spacing
      md: '0.75rem',    // 12px - medium internal spacing
      lg: '1rem',       // 16px - large internal spacing
      xl: '1.5rem',     // 24px - extra large internal spacing
    },

    // Layout spacing
    layout: {
      xs: '1rem',       // 16px - small sections
      sm: '1.5rem',     // 24px - medium sections
      md: '2rem',       // 32px - standard sections
      lg: '3rem',       // 48px - large sections
      xl: '4rem',       // 64px - extra large sections
      '2xl': '6rem',    // 96px - huge sections
      '3xl': '8rem',    // 128px - massive sections
    },

    // Container spacing
    container: {
      xs: '1rem',       // 16px - mobile
      sm: '1.5rem',     // 24px - tablet
      md: '2rem',       // 32px - desktop
      lg: '3rem',       // 48px - large desktop
      xl: '4rem',       // 64px - extra large desktop
    },

    // Form spacing
    form: {
      field: '1rem',    // 16px - between form fields
      group: '1.5rem',  // 24px - between form groups
      section: '2rem',  // 32px - between form sections
    },

    // Card spacing
    card: {
      xs: '0.75rem',    // 12px - compact cards
      sm: '1rem',       // 16px - small cards
      md: '1.5rem',     // 24px - standard cards
      lg: '2rem',       // 32px - large cards
      xl: '2.5rem',     // 40px - featured cards
    },

    // Navigation spacing
    nav: {
      item: '0.75rem',  // 12px - between nav items
      group: '1.5rem',  // 24px - between nav groups
      section: '2rem',  // 32px - between nav sections
    }
  }
} as const;

export type SpacingTokens = typeof spacing;
