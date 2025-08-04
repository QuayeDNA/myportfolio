// Button Component Patterns

export const buttonPatterns = {
  primary: {
    base: `
      inline-flex items-center justify-center gap-2 px-6 py-3
      font-medium text-white
      bg-gradient-to-r from-cyan-500 to-blue-600
      border border-cyan-400/50
      rounded-lg
      shadow-lg shadow-cyan-500/25
      transition-all duration-300 ease-out
      hover:shadow-xl hover:shadow-cyan-500/40
      hover:scale-105
      active:scale-95
      focus:outline-none focus:ring-2 focus:ring-cyan-400/50
      disabled:opacity-50 disabled:cursor-not-allowed
    `,
    loading: `
      animate-pulse
      cursor-wait
    `,
    icon: `
      w-5 h-5
    `
  },
  
  secondary: {
    base: `
      inline-flex items-center justify-center gap-2 px-6 py-3
      font-medium text-cyan-400
      bg-slate-800/80 backdrop-blur-sm
      border border-cyan-400/30
      rounded-lg
      shadow-md shadow-slate-900/50
      transition-all duration-300 ease-out
      hover:bg-slate-700/80
      hover:border-cyan-400/50
      hover:shadow-lg hover:shadow-cyan-400/20
      hover:scale-105
      active:scale-95
      focus:outline-none focus:ring-2 focus:ring-cyan-400/30
      disabled:opacity-50 disabled:cursor-not-allowed
    `,
    loading: `
      animate-pulse
      cursor-wait
    `,
    icon: `
      w-5 h-5
    `
  },
  
  terminal: {
    base: `
      inline-flex items-center justify-center gap-2 px-4 py-2
      font-mono text-sm text-green-400
      bg-slate-900/90 backdrop-blur-sm
      border border-green-400/30
      rounded
      shadow-sm shadow-green-400/10
      transition-all duration-200 ease-out
      hover:bg-slate-800/90
      hover:border-green-400/50
      hover:shadow-md hover:shadow-green-400/20
      active:scale-95
      focus:outline-none focus:ring-1 focus:ring-green-400/50
      disabled:opacity-50 disabled:cursor-not-allowed
    `,
    loading: `
      animate-pulse
      cursor-wait
    `,
    icon: `
      w-4 h-4
    `
  },
  
  danger: {
    base: `
      inline-flex items-center justify-center gap-2 px-6 py-3
      font-medium text-white
      bg-gradient-to-r from-red-500 to-orange-600
      border border-red-400/50
      rounded-lg
      shadow-lg shadow-red-500/25
      transition-all duration-300 ease-out
      hover:shadow-xl hover:shadow-red-500/40
      hover:scale-105
      active:scale-95
      focus:outline-none focus:ring-2 focus:ring-red-400/50
      disabled:opacity-50 disabled:cursor-not-allowed
    `,
    loading: `
      animate-pulse
      cursor-wait
    `,
    icon: `
      w-5 h-5
    `
  },
  
  ghost: {
    base: `
      inline-flex items-center justify-center gap-2 px-4 py-2
      font-medium text-slate-300
      bg-transparent
      border border-transparent
      rounded-lg
      transition-all duration-200 ease-out
      hover:bg-slate-800/50
      hover:text-white
      active:scale-95
      focus:outline-none focus:ring-2 focus:ring-slate-400/30
      disabled:opacity-50 disabled:cursor-not-allowed
    `,
    loading: `
      animate-pulse
      cursor-wait
    `,
    icon: `
      w-5 h-5
    `
  }
} as const;

export type ButtonVariant = keyof typeof buttonPatterns; 