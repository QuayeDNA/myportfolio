// Indicator Component Patterns

export const indicatorPatterns = {
  progress: {
    base: `
      w-full bg-slate-700 rounded-full
      overflow-hidden
    `,
    bar: `
      h-2 bg-gradient-to-r from-cyan-500 to-blue-600
      rounded-full
      transition-all duration-300 ease-out
      shadow-sm shadow-cyan-500/25
    `,
    terminal: `
      w-full bg-slate-800 rounded
      overflow-hidden
    `,
    terminalBar: `
      h-1.5 bg-gradient-to-r from-green-500 to-cyan-600
      rounded
      transition-all duration-300 ease-out
      shadow-sm shadow-green-500/25
    `
  },
  
  status: {
    online: `
      w-3 h-3 bg-green-400 rounded-full
      shadow-sm shadow-green-400/50
      animate-pulse
    `,
    offline: `
      w-3 h-3 bg-red-400 rounded-full
      shadow-sm shadow-red-400/50
    `,
    warning: `
      w-3 h-3 bg-yellow-400 rounded-full
      shadow-sm shadow-yellow-400/50
      animate-pulse
    `,
    loading: `
      w-3 h-3 bg-slate-400 rounded-full
      shadow-sm shadow-slate-400/50
      animate-spin
    `
  },
  
  pulse: {
    primary: `
      w-4 h-4 bg-cyan-400 rounded-full
      shadow-lg shadow-cyan-400/50
      animate-ping
    `,
    success: `
      w-4 h-4 bg-green-400 rounded-full
      shadow-lg shadow-green-400/50
      animate-ping
    `,
    warning: `
      w-4 h-4 bg-yellow-400 rounded-full
      shadow-lg shadow-yellow-400/50
      animate-ping
    `,
    error: `
      w-4 h-4 bg-red-400 rounded-full
      shadow-lg shadow-red-400/50
      animate-ping
    `
  },
  
  spinner: {
    primary: `
      w-6 h-6 border-2 border-slate-600 border-t-cyan-400
      rounded-full animate-spin
    `,
    terminal: `
      w-4 h-4 border-2 border-slate-700 border-t-green-400
      rounded-full animate-spin
    `,
    holographic: `
      w-6 h-6 border-2 border-slate-600 border-t-cyan-400
      rounded-full animate-spin
      shadow-lg shadow-cyan-400/25
    `
  },
  
  glow: {
    cyan: `
      w-2 h-2 bg-cyan-400 rounded-full
      shadow-lg shadow-cyan-400/75
      animate-pulse
    `,
    green: `
      w-2 h-2 bg-green-400 rounded-full
      shadow-lg shadow-green-400/75
      animate-pulse
    `,
    orange: `
      w-2 h-2 bg-orange-400 rounded-full
      shadow-lg shadow-orange-400/75
      animate-pulse
    `,
    purple: `
      w-2 h-2 bg-purple-400 rounded-full
      shadow-lg shadow-purple-400/75
      animate-pulse
    `
  }
} as const;

export type IndicatorVariant = keyof typeof indicatorPatterns; 