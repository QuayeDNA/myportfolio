// Status Component Patterns

export const statusPatterns = {
  success: {
    base: `
      inline-flex items-center gap-2 px-3 py-1
      text-green-400 text-sm font-medium
      bg-green-900/20 backdrop-blur-sm
      border border-green-400/30
      rounded-full
      shadow-sm shadow-green-400/10
    `,
    icon: `
      w-4 h-4 text-green-400
    `,
    dot: `
      w-2 h-2 bg-green-400 rounded-full
      animate-pulse
    `
  },
  
  error: {
    base: `
      inline-flex items-center gap-2 px-3 py-1
      text-red-400 text-sm font-medium
      bg-red-900/20 backdrop-blur-sm
      border border-red-400/30
      rounded-full
      shadow-sm shadow-red-400/10
    `,
    icon: `
      w-4 h-4 text-red-400
    `,
    dot: `
      w-2 h-2 bg-red-400 rounded-full
      animate-pulse
    `
  },
  
  warning: {
    base: `
      inline-flex items-center gap-2 px-3 py-1
      text-yellow-400 text-sm font-medium
      bg-yellow-900/20 backdrop-blur-sm
      border border-yellow-400/30
      rounded-full
      shadow-sm shadow-yellow-400/10
    `,
    icon: `
      w-4 h-4 text-yellow-400
    `,
    dot: `
      w-2 h-2 bg-yellow-400 rounded-full
      animate-pulse
    `
  },
  
  info: {
    base: `
      inline-flex items-center gap-2 px-3 py-1
      text-cyan-400 text-sm font-medium
      bg-cyan-900/20 backdrop-blur-sm
      border border-cyan-400/30
      rounded-full
      shadow-sm shadow-cyan-400/10
    `,
    icon: `
      w-4 h-4 text-cyan-400
    `,
    dot: `
      w-2 h-2 bg-cyan-400 rounded-full
      animate-pulse
    `
  },
  
  loading: {
    base: `
      inline-flex items-center gap-2 px-3 py-1
      text-slate-300 text-sm font-medium
      bg-slate-800/50 backdrop-blur-sm
      border border-slate-600/50
      rounded-full
      shadow-sm shadow-slate-900/50
    `,
    icon: `
      w-4 h-4 text-slate-400 animate-spin
    `,
    dot: `
      w-2 h-2 bg-slate-400 rounded-full
      animate-pulse
    `,
    spinner: `
      w-4 h-4 border-2 border-slate-600 border-t-slate-300
      rounded-full animate-spin
    `
  },
  
  terminal: {
    base: `
      inline-flex items-center gap-2 px-2 py-1
      text-green-400 text-xs font-mono
      bg-slate-900/90 backdrop-blur-sm
      border border-green-400/20
      rounded
      shadow-sm shadow-green-400/5
    `,
    icon: `
      w-3 h-3 text-green-400
    `,
    dot: `
      w-1.5 h-1.5 bg-green-400 rounded-full
      animate-pulse
    `
  }
} as const;

export type StatusVariant = keyof typeof statusPatterns; 