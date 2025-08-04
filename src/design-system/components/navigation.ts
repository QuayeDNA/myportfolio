// Navigation Component Patterns

export const navigationPatterns = {
  primary: {
    base: `
      flex items-center gap-4
      bg-slate-900/80 backdrop-blur-sm
      border border-slate-600/50
      rounded-lg
      shadow-lg shadow-slate-900/50
      p-4
    `,
    item: `
      flex items-center gap-2 px-4 py-2
      text-slate-300 font-medium
      rounded-lg
      transition-all duration-200 ease-out
      hover:text-white
      hover:bg-slate-800/50
      active:scale-95
      focus:outline-none focus:ring-2 focus:ring-slate-400/30
    `,
    active: `
      text-cyan-400 bg-slate-800/80
      border border-cyan-400/30
      shadow-sm shadow-cyan-400/10
    `,
    icon: `
      w-5 h-5
    `
  },
  
  terminal: {
    base: `
      flex items-center gap-3
      bg-slate-900/90 backdrop-blur-sm
      border border-green-400/30
      rounded
      shadow-md shadow-green-400/10
      p-3 font-mono text-sm
    `,
    item: `
      flex items-center gap-2 px-3 py-1.5
      text-slate-400 font-mono
      rounded
      transition-all duration-200 ease-out
      hover:text-green-400
      hover:bg-slate-800/50
      active:scale-95
      focus:outline-none focus:ring-1 focus:ring-green-400/50
    `,
    active: `
      text-green-400 bg-slate-800/80
      border border-green-400/20
      shadow-sm shadow-green-400/5
    `,
    icon: `
      w-4 h-4
    `
  },
  
  holographic: {
    base: `
      flex items-center gap-4
      bg-gradient-to-r from-cyan-900/20 to-blue-900/20 backdrop-blur-sm
      border border-cyan-400/30
      rounded-lg
      shadow-lg shadow-cyan-500/20
      p-4
      relative overflow-hidden
    `,
    item: `
      flex items-center gap-2 px-4 py-2
      text-slate-300 font-medium
      rounded-lg
      transition-all duration-200 ease-out
      hover:text-cyan-400
      hover:bg-slate-800/50
      active:scale-95
      focus:outline-none focus:ring-2 focus:ring-cyan-400/30
      relative z-10
    `,
    active: `
      text-cyan-400 bg-slate-800/80
      border border-cyan-400/30
      shadow-sm shadow-cyan-400/10
    `,
    icon: `
      w-5 h-5
    `,
    glow: `
      absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5
      animate-pulse
    `
  },
  
  minimal: {
    base: `
      flex items-center gap-2
      bg-transparent
      p-2
    `,
    item: `
      flex items-center gap-2 px-3 py-2
      text-slate-400 font-medium
      rounded-lg
      transition-all duration-200 ease-out
      hover:text-white
      hover:bg-slate-800/50
      active:scale-95
      focus:outline-none focus:ring-2 focus:ring-slate-400/30
    `,
    active: `
      text-white bg-slate-800/80
    `,
    icon: `
      w-5 h-5
    `
  }
} as const;

export type NavigationVariant = keyof typeof navigationPatterns; 