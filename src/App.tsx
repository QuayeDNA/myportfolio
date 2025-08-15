import './App.css';
import Terminal from './components/Terminal';
import Layout from './components/layout/Layout';

function App(): JSX.Element {
  return (
    <Layout>
      {/* Hero Section */}
      <section id="command" className="relative">
        {/* Welcome Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="relative inline-block">
            {/* Enhanced Holographic background effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10 blur-xl rounded-lg transform -rotate-1 animate-pulse" 
                 style={{ animationDuration: '3s' }} />
            
            <h1 className="relative text-3xl sm:text-4xl lg:text-5xl font-bold text-center py-6 sm:py-8 text-cyan-400 tracking-tight animate-fadeInDown"
                 style={{ animationDelay: '0.2s', animationDuration: '0.8s' }}>
              Welcome to the{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
                Digital Universe
              </span>
            </h1>
          </div>
          
          <div className="mt-4 space-y-2">
            <p className="text-cyan-300/80 text-sm sm:text-base lg:text-lg font-mono">
              Interactive Terminal Interface - Type{' '}
              <span className="px-2 py-1 bg-cyan-400/20 border border-cyan-400/30 rounded text-cyan-300 font-bold">
                help
              </span>{' '}
              to get started
            </p>
            
            {/* System Status Indicator */}
            <div className="flex items-center justify-center space-x-4 text-xs sm:text-sm font-mono text-cyan-400/70">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-lg shadow-green-400/50" />
                <span>BOOT_SEQUENCE_COMPLETE</span>
              </div>
              <div className="hidden sm:block">|</div>
              <div className="hidden sm:flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-lg shadow-cyan-400/50" />
                <span>TERMINAL_READY</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Terminal Container */}
        <div className="relative max-w-5xl mx-auto animate-fadeInUp"
             style={{ animationDelay: '0.4s', animationDuration: '1s' }}>
          {/* Enhanced Terminal glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-transparent to-purple-500/20 blur-xl rounded-lg opacity-50 animate-pulse" 
               style={{ animationDuration: '4s' }} />
          
          {/* Terminal Emulator */}
          <div className="relative">
            <Terminal className="w-full" />
          </div>
        </div>

        {/* Footer Status */}
        <div className="mt-8 sm:mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-cyan-500/70 text-xs sm:text-sm font-mono">
            <div className="flex items-center space-x-2">
              <span className="text-green-400">◆</span>
              <span>Boot sequence complete</span>
              <span className="text-green-400">◆</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-4">
              <div className="flex items-center space-x-2">
                <span>System status:</span>
                <span className="text-green-400 font-bold">ONLINE</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>Security:</span>
                <span className="text-cyan-400 font-bold">GUEST ACCESS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Sections for Navigation */}
      <section id="development" className="py-16 sm:py-20">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-4">
            Development Zone
          </h2>
          <p className="text-cyan-300/70 font-mono">
            Coming soon - Interactive development environment
          </p>
        </div>
      </section>

      <section id="design" className="py-16 sm:py-20">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-purple-400 mb-4">
            Design Studio
          </h2>
          <p className="text-purple-300/70 font-mono">
            Coming soon - Creative workstation interface
          </p>
        </div>
      </section>

      <section id="gamedev" className="py-16 sm:py-20">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-orange-400 mb-4">
            GameDev Engine
          </h2>
          <p className="text-orange-300/70 font-mono">
            Coming soon - Interactive gaming environment
          </p>
        </div>
      </section>
    </Layout>
  );
}

export default App;