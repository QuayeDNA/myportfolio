import { motion, AnimatePresence } from 'framer-motion';
import { FiTerminal, FiCode } from 'react-icons/fi';
import { FaPalette, FaGamepad } from 'react-icons/fa';
import { Zone } from '../App';
import { useState } from 'react';

interface NavigationOrbProps {
  currentZone: Zone;
  onZoneChange: (zone: Zone) => void;
}

interface ZoneConfig {
  id: Zone;
  icon: JSX.Element;
  label: string;
  color: string;
  description: string;
}

const NavigationOrb = ({ currentZone, onZoneChange }: NavigationOrbProps): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const zones: ZoneConfig[] = [
    {
      id: 'command',
      icon: <FiTerminal size={24} />,
      label: 'Command Center',
      color: 'from-blue-500 to-cyan-500',
      description: 'Terminal interface & navigation hub'
    },
    {
      id: 'development',
      icon: <FiCode size={24} />,
      label: 'Development',
      color: 'from-green-500 to-emerald-500',
      description: 'Code editor & project showcase'
    },
    {
      id: 'design',
      icon: <FaPalette size={24} />,
      label: 'Design',
      color: 'from-purple-500 to-pink-500',
      description: 'Creative studio & visual gallery'
    },
    {
      id: 'gamedev',
      icon: <FaGamepad size={24} />,
      label: 'Game Dev',
      color: 'from-orange-500 to-red-500',
      description: 'Interactive games & 3D demos'
    }
  ];

  const handleZoneChange = (zone: Zone) => {
    onZoneChange(zone);
    setIsMenuOpen(false);
  };

  return (
    <div className="fixed top-4 left-4 z-50 md:top-6 md:left-6">
      <motion.div
        className="relative"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {/* Main Orb */}
        <motion.div
          className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-600 shadow-2xl cursor-pointer relative overflow-hidden"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {/* Glow Effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/20 to-cyan-500/20"
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          {/* Current Zone Icon */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center text-white"
            key={currentZone}
            initial={{ rotate: -180, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="w-6 h-6 md:w-6 md:h-6 flex items-center justify-center">
              {zones.find(zone => zone.id === currentZone)?.icon}
            </div>
          </motion.div>

          {/* Menu Toggle Indicator */}
          <motion.div
            className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-slate-400 rounded-full"
            animate={{ 
              y: isMenuOpen ? 4 : 0,
              opacity: isMenuOpen ? 1 : 0.5
            }}
            transition={{ duration: 0.2 }}
          />
        </motion.div>

        {/* Zone Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="absolute top-16 md:top-20 left-0 bg-slate-800/90 backdrop-blur-sm rounded-lg border border-slate-600 shadow-xl p-2 min-w-[180px] md:min-w-[200px]"
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              {zones.map((zone) => (
                <motion.button
                  key={zone.id}
                  onClick={() => handleZoneChange(zone.id)}
                  className={`w-full flex items-center gap-2 md:gap-3 p-2 md:p-3 rounded-md text-left transition-all duration-200 ${
                    currentZone === zone.id
                      ? 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30'
                      : 'hover:bg-slate-700/50'
                  }`}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className={`p-1.5 md:p-2 rounded-md bg-gradient-to-br ${zone.color}`}>
                    <div className="w-4 h-4 md:w-6 md:h-6 flex items-center justify-center">
                      {zone.icon}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-white font-medium text-xs md:text-sm truncate">{zone.label}</div>
                    <div className="text-slate-400 text-xs truncate">{zone.description}</div>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Particles around orb */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-purple-400 rounded-full"
            animate={{
              x: [0, Math.cos(i * 45 * Math.PI / 180) * 20],
              y: [0, Math.sin(i * 45 * Math.PI / 180) * 20],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
            style={{
              left: '50%',
              top: '50%',
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default NavigationOrb; 