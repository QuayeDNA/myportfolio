import { useState, useEffect } from 'react';
import { ChevronRight, Terminal, Code, Palette, Gamepad2, Zap, Network, Cpu, Wifi } from 'lucide-react';

interface NavigationOrbProps {
  currentZone: 'command' | 'development' | 'design' | 'gamedev';
  onZoneChange: (zone: 'command' | 'development' | 'design' | 'gamedev') => void;
}

interface ZoneConfig {
  id: 'command' | 'development' | 'design' | 'gamedev';
  icon: JSX.Element;
  label: string;
  color: string;
  description: string;
  shortcut: string;
  bgPattern: string;
}

const NavigationOrb = ({ currentZone, onZoneChange }: NavigationOrbProps): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [pulseIntensity, setPulseIntensity] = useState(0.3);
  const [scanAngle, setScanAngle] = useState(0);

  const zones: ZoneConfig[] = [
    {
      id: 'command',
      icon: <Terminal className="w-4 h-4 md:w-5 md:h-5" />,
      label: 'Command Center',
      color: 'from-blue-500 to-cyan-500',
      description: 'Terminal interface & system control',
      shortcut: 'CMD',
      bgPattern: 'radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)'
    },
    {
      id: 'development',
      icon: <Code className="w-4 h-4 md:w-5 md:h-5" />,
      label: 'Development',
      color: 'from-green-500 to-emerald-500',
      description: 'Code workspace & project showcase',
      shortcut: 'DEV',
      bgPattern: 'radial-gradient(circle at 70% 20%, rgba(34, 197, 94, 0.1) 0%, transparent 50%)'
    },
    {
      id: 'design',
      icon: <Palette className="w-4 h-4 md:w-5 md:h-5" />,
      label: 'Design Studio',
      color: 'from-purple-500 to-pink-500',
      description: 'Creative workspace & visual gallery',
      shortcut: 'DSN',
      bgPattern: 'radial-gradient(circle at 50% 80%, rgba(168, 85, 247, 0.1) 0%, transparent 50%)'
    },
    {
      id: 'gamedev',
      icon: <Gamepad2 className="w-4 h-4 md:w-5 md:h-5" />,
      label: 'Game Engine',
      color: 'from-orange-500 to-red-500',
      description: 'Interactive experiences & 3D worlds',
      shortcut: 'GME',
      bgPattern: 'radial-gradient(circle at 20% 60%, rgba(249, 115, 22, 0.1) 0%, transparent 50%)'
    }
  ];

  // Continuous scanning animation
  useEffect(() => {
    const interval = setInterval(() => {
      setScanAngle(prev => (prev + 2) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Pulse effect based on activity
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseIntensity(prev => prev === 0.3 ? 0.6 : 0.3);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleZoneChange = (zone: 'command' | 'development' | 'design' | 'gamedev') => {
    onZoneChange(zone);
    setIsMenuOpen(false);
  };

  const currentZoneConfig = zones.find(zone => zone.id === currentZone);

  return (
    <div className="fixed top-4 left-4 z-50 md:top-6 md:left-6">
      <div className="relative">
        {/* Outer Glow Ring */}
        <div 
          className="absolute inset-0 w-16 h-16 md:w-20 md:h-20 rounded-full animate-pulse"
          style={{
            background: `conic-gradient(from ${scanAngle}deg, transparent 270deg, rgba(96, 165, 250, 0.3) 360deg)`,
            filter: 'blur(2px)',
            transform: 'scale(1.2)',
          }}
        />

        {/* Holographic Scanner Ring */}
        <div 
          className="absolute inset-1 w-14 h-14 md:w-18 md:h-18 rounded-full border-2 border-transparent"
          style={{
            background: `conic-gradient(from ${scanAngle}deg, transparent 300deg, rgba(34, 211, 238, 0.8) 320deg, transparent 340deg)`,
            maskComposite: 'subtract',
            WebkitMaskComposite: 'subtract',
          }}
        />

        {/* Main Orb Container */}
        <div
          className="relative w-12 h-12 md:w-16 md:h-16 rounded-full cursor-pointer group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {/* Primary Orb Background */}
          <div 
            className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-800/90 via-slate-900/95 to-black border border-slate-600/50 backdrop-blur-sm shadow-2xl transition-all duration-300"
            style={{
              boxShadow: `
                0 0 ${isHovered ? '30px' : '20px'} rgba(96, 165, 250, ${pulseIntensity}),
                inset 0 1px 0 rgba(255, 255, 255, 0.1),
                inset 0 -1px 0 rgba(0, 0, 0, 0.5)
              `,
              transform: `scale(${isHovered ? 1.05 : 1})`,
            }}
          />

          {/* Inner Holographic Layer */}
          <div 
            className="absolute inset-1 rounded-full bg-gradient-to-br opacity-40"
            style={{
              background: currentZoneConfig?.bgPattern,
            }}
          />

          {/* Center Icon */}
          <div className="absolute inset-0 flex items-center justify-center text-white transition-all duration-300">
            <div 
              className={`transition-all duration-500 ${isMenuOpen ? 'rotate-180 scale-110' : 'rotate-0'}`}
              style={{
                filter: `drop-shadow(0 0 ${isHovered ? '8px' : '4px'} rgba(96, 165, 250, 0.6))`,
              }}
            >
              {currentZoneConfig?.icon}
            </div>
          </div>

          {/* Status Indicator */}
          <div className="absolute -bottom-1 -right-1 w-3 h-3 md:w-4 md:h-4 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 border-2 border-slate-900 animate-pulse shadow-lg">
            <div className="absolute inset-0.5 rounded-full bg-white/20 animate-ping" />
          </div>

          {/* Scanning Lines */}
          <div 
            className="absolute inset-0 rounded-full overflow-hidden opacity-60"
            style={{
              background: `conic-gradient(from ${scanAngle * 2}deg, transparent 350deg, rgba(34, 211, 238, 0.2) 360deg)`,
            }}
          />
        </div>

        {/* Zone Menu */}
        {isMenuOpen && (
          <div
            className="absolute top-16 md:top-20 left-0 min-w-[280px] md:min-w-[320px] bg-slate-900/95 backdrop-blur-md rounded-xl border border-slate-600/50 shadow-2xl overflow-hidden animate-in slide-in-from-top-2 duration-200"
            style={{
              boxShadow: `
                0 20px 60px rgba(0, 0, 0, 0.5),
                0 0 0 1px rgba(96, 165, 250, 0.1),
                inset 0 1px 0 rgba(255, 255, 255, 0.05)
              `,
            }}
          >
            {/* Menu Header */}
            <div className="p-4 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/50 to-slate-900/50">
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-red-500/80" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
                  <div className="w-2 h-2 rounded-full bg-green-500/80" />
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Network className="w-4 h-4" />
                  <span className="text-sm font-mono">Zone Navigator</span>
                </div>
                <div className="ml-auto flex items-center gap-1 text-xs text-slate-400">
                  <Wifi className="w-3 h-3" />
                  <span>ONLINE</span>
                </div>
              </div>
            </div>

            {/* Zone Options */}
            <div className="p-2">
              {zones.map((zone, index) => (
                <button
                  key={zone.id}
                  onClick={() => handleZoneChange(zone.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 group relative overflow-hidden ${
                    currentZone === zone.id
                      ? 'bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/30 shadow-lg'
                      : 'hover:bg-slate-800/50 hover:border-slate-600/50 border border-transparent'
                  }`}
                  style={{
                    animationDelay: `${index * 50}ms`,
                  }}
                >
                  {/* Background Pattern */}
                  <div 
                    className="absolute inset-0 opacity-30"
                    style={{ background: zone.bgPattern }}
                  />
                  
                  {/* Zone Icon */}
                  <div className={`relative p-2.5 rounded-md bg-gradient-to-br ${zone.color} shadow-lg group-hover:scale-105 transition-transform duration-200`}>
                    <div className="relative z-10">
                      {zone.icon}
                    </div>
                    <div className="absolute inset-0 rounded-md bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </div>

                  {/* Zone Info */}
                  <div className="flex-1 min-w-0 relative z-10">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-white font-medium text-sm truncate">{zone.label}</span>
                      {currentZone === zone.id && (
                        <span className="px-1.5 py-0.5 text-xs bg-blue-500/20 text-blue-300 rounded border border-blue-500/30 font-mono">
                          ACTIVE
                        </span>
                      )}
                    </div>
                    <div className="text-slate-400 text-xs truncate">{zone.description}</div>
                  </div>

                  {/* Shortcut & Arrow */}
                  <div className="flex items-center gap-2 relative z-10">
                    <span className="px-2 py-1 text-xs bg-slate-700/50 text-slate-300 rounded font-mono border border-slate-600/50">
                      {zone.shortcut}
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-200" />
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -skew-x-12 translate-x-full group-hover:translate-x-0" />
                </button>
              ))}
            </div>

            {/* Menu Footer */}
            <div className="p-3 border-t border-slate-700/50 bg-slate-800/30">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <Cpu className="w-3 h-3" />
                  <span>System Status: Optimal</span>
                </div>
                <div className="flex items-center gap-1">
                  <Zap className="w-3 h-3 text-yellow-400" />
                  <span className="text-yellow-400">98%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Floating Data Particles */}
        {isHovered && (
          <>
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-ping"
                style={{
                  left: `${50 + Math.cos(i * 60 * Math.PI / 180) * 25}%`,
                  top: `${50 + Math.sin(i * 60 * Math.PI / 180) * 25}%`,
                  animationDelay: `${i * 200}ms`,
                  animationDuration: '2s',
                }}
              />
            ))}
          </>
        )}

        {/* Connection Lines (when menu is open) */}
        {isMenuOpen && (
          <div className="absolute top-12 left-6 w-px h-8 bg-gradient-to-b from-cyan-500/50 to-transparent animate-pulse" />
        )}
      </div>
    </div>
  );
};

export default NavigationOrb;