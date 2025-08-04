// Card Component Patterns

export const cardPatterns = {
  primary: {
    base: `
      bg-slate-900/80 backdrop-blur-sm
      border border-slate-600/50
      rounded-lg
      shadow-lg shadow-slate-900/50
      transition-all duration-300 ease-out
      hover:shadow-xl hover:shadow-slate-800/60
      hover:border-slate-500/70
      hover:scale-[1.02]
    `,
    header: `
      p-6 border-b border-slate-700/50
    `,
    body: `
      p-6
    `,
    footer: `
      p-6 border-t border-slate-700/50
    `
  },
  
  terminal: {
    base: `
      bg-slate-900/90 backdrop-blur-sm
      border border-green-400/30
      rounded
      shadow-md shadow-green-400/10
      transition-all duration-200 ease-out
      hover:shadow-lg hover:shadow-green-400/20
      hover:border-green-400/50
    `,
    header: `
      p-4 border-b border-green-400/20
      bg-slate-800/50
    `,
    body: `
      p-4 font-mono text-sm
    `,
    footer: `
      p-4 border-t border-green-400/20
      bg-slate-800/30
    `
  },
  
  holographic: {
    base: `
      bg-gradient-to-br from-cyan-900/20 to-blue-900/20 backdrop-blur-sm
      border border-cyan-400/30
      rounded-lg
      shadow-lg shadow-cyan-500/20
      transition-all duration-300 ease-out
      hover:shadow-xl hover:shadow-cyan-500/30
      hover:border-cyan-400/50
      hover:scale-[1.02]
      relative overflow-hidden
    `,
    header: `
      p-6 border-b border-cyan-400/20
      relative z-10
    `,
    body: `
      p-6 relative z-10
    `,
    footer: `
      p-6 border-t border-cyan-400/20
      relative z-10
    `,
    glow: `
      absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10
      animate-pulse
    `
  },
  
  energy: {
    base: `
      bg-gradient-to-br from-orange-900/20 to-red-900/20 backdrop-blur-sm
      border border-orange-400/30
      rounded-lg
      shadow-lg shadow-orange-500/20
      transition-all duration-300 ease-out
      hover:shadow-xl hover:shadow-orange-500/30
      hover:border-orange-400/50
      hover:scale-[1.02]
      relative overflow-hidden
    `,
    header: `
      p-6 border-b border-orange-400/20
      relative z-10
    `,
    body: `
      p-6 relative z-10
    `,
    footer: `
      p-6 border-t border-orange-400/20
      relative z-10
    `,
    glow: `
      absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10
      animate-pulse
    `
  },
  
  glass: {
    base: `
      bg-white/5 backdrop-blur-md
      border border-white/10
      rounded-lg
      shadow-lg shadow-black/20
      transition-all duration-300 ease-out
      hover:bg-white/10
      hover:shadow-xl hover:shadow-black/30
      hover:scale-[1.02]
    `,
    header: `
      p-6 border-b border-white/10
    `,
    body: `
      p-6
    `,
    footer: `
      p-6 border-t border-white/10
    `
  }
} as const;

export type CardVariant = keyof typeof cardPatterns; 