// Panel Component Patterns

export const panelPatterns = {
  primary: {
    base: `
      bg-slate-900/80 backdrop-blur-sm
      border border-slate-600/50
      rounded-lg
      shadow-lg shadow-slate-900/50
      overflow-hidden
    `,
    header: `
      p-6 border-b border-slate-700/50
      bg-slate-800/50
    `,
    body: `
      p-6
    `,
    footer: `
      p-6 border-t border-slate-700/50
      bg-slate-800/30
    `
  },
  
  terminal: {
    base: `
      bg-slate-900/90 backdrop-blur-sm
      border border-green-400/30
      rounded
      shadow-md shadow-green-400/10
      overflow-hidden
      font-mono text-sm
    `,
    header: `
      p-4 border-b border-green-400/20
      bg-slate-800/50
    `,
    body: `
      p-4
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
      overflow-hidden
      relative
    `,
    header: `
      p-6 border-b border-cyan-400/20
      bg-slate-800/50 relative z-10
    `,
    body: `
      p-6 relative z-10
    `,
    footer: `
      p-6 border-t border-cyan-400/20
      bg-slate-800/30 relative z-10
    `,
    glow: `
      absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5
      animate-pulse
    `
  },
  
  energy: {
    base: `
      bg-gradient-to-br from-orange-900/20 to-red-900/20 backdrop-blur-sm
      border border-orange-400/30
      rounded-lg
      shadow-lg shadow-orange-500/20
      overflow-hidden
      relative
    `,
    header: `
      p-6 border-b border-orange-400/20
      bg-slate-800/50 relative z-10
    `,
    body: `
      p-6 relative z-10
    `,
    footer: `
      p-6 border-t border-orange-400/20
      bg-slate-800/30 relative z-10
    `,
    glow: `
      absolute inset-0 bg-gradient-to-r from-orange-500/5 to-red-500/5
      animate-pulse
    `
  },
  
  glass: {
    base: `
      bg-white/5 backdrop-blur-md
      border border-white/10
      rounded-lg
      shadow-lg shadow-black/20
      overflow-hidden
    `,
    header: `
      p-6 border-b border-white/10
      bg-white/5
    `,
    body: `
      p-6
    `,
    footer: `
      p-6 border-t border-white/10
      bg-white/5
    `
  }
} as const;

export type PanelVariant = keyof typeof panelPatterns; 