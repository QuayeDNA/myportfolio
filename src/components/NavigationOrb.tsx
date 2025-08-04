import { useState, useEffect } from 'react';
import { ChevronRight, Terminal, Code, Palette, Gamepad2, Zap, Cpu, Wifi, AlertTriangle, Shield, Activity } from 'lucide-react';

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
  status: 'online' | 'warning' | 'error';
  security: 'secure' | 'compromised' | 'firewall';
}

const NavigationOrb = ({ currentZone, onZoneChange }: NavigationOrbProps): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [pulseIntensity, setPulseIntensity] = useState(0.3);
  // const [scanAngle, setScanAngle] = useState(0);
  const [terminalText, setTerminalText] = useState('');

  const zones: ZoneConfig[] = [
    {
      id: 'command',
      icon: <Terminal className="w-4 h-4 md:w-5 md:h-5" />,
      label: 'COMMAND_CENTER',
      color: 'from-cyan-500 to-blue-600',
      description: 'SYSTEM_TERMINAL_ACCESS',
      shortcut: 'CMD',
      bgPattern: 'radial-gradient(circle at 30% 30%, rgba(6, 182, 212, 0.2) 0%, transparent 50%)',
      status: 'online',
      security: 'secure'
    },
    {
      id: 'development',
      icon: <Code className="w-4 h-4 md:w-5 md:h-5" />,
      label: 'DEV_WORKSPACE',
      color: 'from-green-500 to-emerald-600',
      description: 'CODE_COMPILATION_ENGINE',
      shortcut: 'DEV',
      bgPattern: 'radial-gradient(circle at 70% 20%, rgba(34, 197, 94, 0.2) 0%, transparent 50%)',
      status: 'online',
      security: 'secure'
    },
    {
      id: 'design',
      icon: <Palette className="w-4 h-4 md:w-5 md:h-5" />,
      label: 'DESIGN_STUDIO',
      color: 'from-purple-500 to-pink-600',
      description: 'VISUAL_RENDERING_ENGINE',
      shortcut: 'DSN',
      bgPattern: 'radial-gradient(circle at 50% 80%, rgba(168, 85, 247, 0.2) 0%, transparent 50%)',
      status: 'warning',
      security: 'firewall'
    },
    {
      id: 'gamedev',
      icon: <Gamepad2 className="w-4 h-4 md:w-5 md:h-5" />,
      label: 'GAME_ENGINE',
      color: 'from-orange-500 to-red-600',
      description: '3D_RENDERING_SYSTEM',
      shortcut: 'GME',
      bgPattern: 'radial-gradient(circle at 20% 60%, rgba(249, 115, 22, 0.2) 0%, transparent 50%)',
      status: 'online',
      security: 'secure'
    }
  ];

  // Continuous scanning animation
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setScanAngle(prev => (prev + 2) % 360);
  //   }, 50);
  //   return () => clearInterval(interval);
  // }, []);

  // Pulse effect based on activity
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseIntensity(prev => prev === 0.3 ? 0.6 : 0.3);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Terminal text effect
  useEffect(() => {
    const messages = [
      'INITIALIZING_NAV_SYSTEM...',
      'SCANNING_NEURAL_NETWORKS...',
      'AUTHENTICATING_USER_ACCESS...',
      'LOADING_CYBER_INTERFACE...',
      'SYSTEM_STATUS: OPTIMAL'
    ];
    
    let currentIndex = 0;
    const textInterval = setInterval(() => {
      setTerminalText(messages[currentIndex]);
      currentIndex = (currentIndex + 1) % messages.length;
    }, 2000);
    
    return () => clearInterval(textInterval);
  }, []);

  const handleZoneChange = (zone: 'command' | 'development' | 'design' | 'gamedev') => {
    onZoneChange(zone);
    setIsMenuOpen(false);
  };

  const currentZoneConfig = zones.find(zone => zone.id === currentZone);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-green-500';
    }
  };

  const getSecurityIcon = (security: string) => {
    switch (security) {
      case 'secure': return <Shield className="w-3 h-3 text-green-400" />;
      case 'compromised': return <AlertTriangle className="w-3 h-3 text-red-400" />;
      case 'firewall': return <Activity className="w-3 h-3 text-yellow-400" />;
      default: return <Shield className="w-3 h-3 text-green-400" />;
    }
  };

  return (
    <div className="fixed top-4 left-4 z-50 md:top-6 md:left-6">
      <div className="relative">
        {/* Main Orb Container */}
        <div
          className="relative w-16 h-16 md:w-20 md:h-20 rounded-full cursor-pointer group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {/* Primary Orb Background */}
          <div 
            className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-900/95 via-black to-slate-800/90 border-2 border-cyan-400/30 backdrop-blur-sm shadow-2xl transition-all duration-300"
            style={{
              boxShadow: `
                0 0 ${isHovered ? '30px' : '20px'} rgba(6, 182, 212, ${pulseIntensity}),
                inset 0 2px 0 rgba(255, 255, 255, 0.1),
                inset 0 -2px 0 rgba(0, 0, 0, 0.8)
              `,
              transform: `scale(${isHovered ? 1.05 : 1})`,
            }}
          />

          {/* Inner Holographic Layer */}
          <div 
            className="absolute inset-1 rounded-full opacity-40"
            style={{
              background: currentZoneConfig?.bgPattern,
            }}
          />

          {/* Center Icon */}
          <div className="absolute inset-0 flex items-center justify-center text-cyan-400 transition-all duration-300">
            <div 
              className={`transition-all duration-500 ${isMenuOpen ? 'rotate-180 scale-110' : 'rotate-0'}`}
              style={{
                filter: `drop-shadow(0 0 ${isHovered ? '8px' : '4px'} rgba(6, 182, 212, 0.6))`,
              }}
            >
              {currentZoneConfig?.icon}
            </div>
          </div>

          {/* Status Indicator */}
          <div className={`absolute -bottom-1 -right-1 w-3 h-3 md:w-4 md:h-4 rounded-full border-2 border-slate-900 shadow-lg ${getStatusColor(currentZoneConfig?.status || 'online')}`}>
            <div className="absolute inset-0.5 rounded-full bg-white/20 animate-ping" />
          </div>
        </div>

        {/* Zone Menu */}
        {isMenuOpen && (
          <div
            className="absolute top-20 md:top-24 left-0 min-w-[320px] md:min-w-[380px] bg-black/95 backdrop-blur-md rounded-xl border-2 border-cyan-400/30 shadow-2xl overflow-hidden animate-in slide-in-from-top-2 duration-200"
            style={{
              boxShadow: `
                0 25px 80px rgba(0, 0, 0, 0.8),
                0 0 0 2px rgba(6, 182, 212, 0.2),
                inset 0 2px 0 rgba(255, 255, 255, 0.05)
              `,
            }}
          >
            {/* Menu Header */}
            <div className="p-4 border-b-2 border-cyan-400/20 bg-gradient-to-r from-slate-900/90 to-black/90">
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse" />
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                </div>
                <div className="flex items-center gap-2 text-cyan-400">
                  <Terminal className="w-4 h-4" />
                  <span className="text-sm font-mono tracking-wider">NAV_SYSTEM_v2.1</span>
                </div>
                <div className="ml-auto flex items-center gap-2 text-xs text-cyan-400">
                  <Wifi className="w-3 h-3" />
                  <span className="font-mono">ONLINE</span>
                </div>
              </div>
              
              {/* Terminal Text */}
              <div className="mt-2 p-2 bg-black/50 rounded border border-cyan-400/20">
                <div className="text-cyan-400 text-xs font-mono">
                  <span className="text-green-400">$</span> {terminalText}
                  <span className="animate-pulse">|</span>
                </div>
              </div>
            </div>

            {/* Zone Options */}
            <div className="p-3">
              {zones.map((zone, index) => (
                <button
                  key={zone.id}
                  onClick={() => handleZoneChange(zone.id)}
                  className={`w-full flex items-center gap-3 p-4 rounded-lg text-left transition-all duration-200 group relative overflow-hidden ${
                    currentZone === zone.id
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border-2 border-cyan-400/50 shadow-lg'
                      : 'hover:bg-slate-800/50 hover:border-cyan-400/30 border-2 border-transparent'
                  }`}
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  {/* Background Pattern */}
                  <div 
                    className="absolute inset-0 opacity-40"
                    style={{ background: zone.bgPattern }}
                  />
                  
                  {/* Zone Icon */}
                  <div className={`relative p-3 rounded-lg bg-gradient-to-br ${zone.color} shadow-lg group-hover:scale-110 transition-transform duration-200 border border-white/10`}>
                    <div className="relative z-10">
                      {zone.icon}
                    </div>
                    <div className="absolute inset-0 rounded-lg bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </div>

                  {/* Zone Info */}
                  <div className="flex-1 min-w-0 relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-cyan-400 font-mono text-sm tracking-wider truncate">{zone.label}</span>
                      {currentZone === zone.id && (
                        <span className="px-2 py-1 text-xs bg-cyan-500/20 text-cyan-300 rounded border border-cyan-400/50 font-mono">
                          ACTIVE
                        </span>
                      )}
                      {getSecurityIcon(zone.security)}
                    </div>
                    <div className="text-slate-400 text-xs font-mono tracking-wide truncate">{zone.description}</div>
                  </div>

                  {/* Shortcut & Arrow */}
                  <div className="flex items-center gap-2 relative z-10">
                    <span className="px-3 py-1 text-xs bg-black/50 text-cyan-300 rounded border border-cyan-400/30 font-mono tracking-wider">
                      {zone.shortcut}
                    </span>
                    <ChevronRight className="w-4 h-4 text-cyan-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-200" />
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -skew-x-12 translate-x-full group-hover:translate-x-0" />
                </button>
              ))}
            </div>

            {/* Menu Footer */}
            <div className="p-4 border-t-2 border-cyan-400/20 bg-slate-900/50">
              <div className="flex items-center justify-between text-xs text-cyan-400 font-mono">
                <div className="flex items-center gap-2">
                  <Cpu className="w-3 h-3" />
                  <span>SYSTEM_STATUS: OPTIMAL</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-3 h-3 text-yellow-400" />
                  <span className="text-yellow-400">98%</span>
                </div>
              </div>
              
              {/* Security Status */}
              <div className="mt-2 flex items-center gap-4 text-xs text-slate-400 font-mono">
                <div className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-green-400" />
                  <span>SECURITY: ACTIVE</span>
                </div>
                <div className="flex items-center gap-1">
                  <Activity className="w-3 h-3 text-blue-400" />
                  <span>FIREWALL: ENABLED</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Connection Lines (when menu is open) */}
        {isMenuOpen && (
          <div className="absolute top-16 left-8 w-0.5 h-12 bg-gradient-to-b from-cyan-500/80 to-transparent animate-pulse" />
        )}
      </div>
    </div>
  );
};

export default NavigationOrb;