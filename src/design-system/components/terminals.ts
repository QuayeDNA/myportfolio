// Terminal Component Patterns

export const terminalPatterns = {
  primary: {
    base: `
      bg-slate-900/90 backdrop-blur-sm
      border border-green-400/30
      rounded-lg
      shadow-lg shadow-green-400/10
      font-mono text-sm
      overflow-hidden
    `,
    header: `
      flex items-center gap-2 p-3
      bg-slate-800/80 border-b border-green-400/20
    `,
    body: `
      p-4 space-y-2
    `,
    prompt: `
      text-green-400
    `,
    command: `
      text-white
    `,
    output: `
      text-slate-300
    `,
    error: `
      text-red-400
    `,
    success: `
      text-green-400
    `,
    warning: `
      text-yellow-400
    `,
    info: `
      text-cyan-400
    `
  },
  
  holographic: {
    base: `
      bg-gradient-to-br from-cyan-900/20 to-blue-900/20 backdrop-blur-sm
      border border-cyan-400/30
      rounded-lg
      shadow-lg shadow-cyan-500/20
      font-mono text-sm
      overflow-hidden
      relative
    `,
    header: `
      flex items-center gap-2 p-3
      bg-slate-800/50 border-b border-cyan-400/20
      relative z-10
    `,
    body: `
      p-4 space-y-2 relative z-10
    `,
    prompt: `
      text-cyan-400
    `,
    command: `
      text-white
    `,
    output: `
      text-slate-300
    `,
    error: `
      text-red-400
    `,
    success: `
      text-green-400
    `,
    warning: `
      text-yellow-400
    `,
    info: `
      text-cyan-400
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
      font-mono text-sm
      overflow-hidden
      relative
    `,
    header: `
      flex items-center gap-2 p-3
      bg-slate-800/50 border-b border-orange-400/20
      relative z-10
    `,
    body: `
      p-4 space-y-2 relative z-10
    `,
    prompt: `
      text-orange-400
    `,
    command: `
      text-white
    `,
    output: `
      text-slate-300
    `,
    error: `
      text-red-400
    `,
    success: `
      text-green-400
    `,
    warning: `
      text-yellow-400
    `,
    info: `
      text-cyan-400
    `,
    glow: `
      absolute inset-0 bg-gradient-to-r from-orange-500/5 to-red-500/5
      animate-pulse
    `
  },
  
  minimal: {
    base: `
      bg-slate-900/80 backdrop-blur-sm
      border border-slate-600/50
      rounded
      shadow-md shadow-slate-900/50
      font-mono text-sm
      overflow-hidden
    `,
    header: `
      flex items-center gap-2 p-2
      bg-slate-800/50 border-b border-slate-600/30
    `,
    body: `
      p-3 space-y-1
    `,
    prompt: `
      text-slate-400
    `,
    command: `
      text-white
    `,
    output: `
      text-slate-300
    `,
    error: `
      text-red-400
    `,
    success: `
      text-green-400
    `,
    warning: `
      text-yellow-400
    `,
    info: `
      text-cyan-400
    `
  }
} as const;

export type TerminalVariant = keyof typeof terminalPatterns; 