import React from 'react';
import { motion } from 'framer-motion';
import { FiGamepad2, FiTarget, FiZap, FiUsers } from 'react-icons/fi';

const GameDevStatsWidget: React.FC = () => {
  const [stats, setStats] = React.useState({
    fps: 60,
    games: 5,
    players: 1247,
    performance: 98.5
  });

  React.useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        fps: Math.max(55, Math.min(65, prev.fps + (Math.random() - 0.5) * 4)),
        players: prev.players + Math.floor(Math.random() * 5)
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="flex items-center gap-4 p-3 bg-black/30 rounded-lg border border-orange-500/20"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <FiGamepad2 className="text-orange-400 text-sm" />
          <span className="text-xs text-slate-300">Games</span>
          <span className="text-xs text-orange-400 font-mono">{stats.games}</span>
        </div>
        
        <div className="w-px h-4 bg-orange-500/30" />
        
        <div className="flex items-center gap-2">
          <FiTarget className="text-green-400 text-sm" />
          <span className="text-xs text-slate-300">FPS</span>
          <span className="text-xs text-green-400 font-mono">{Math.round(stats.fps)}</span>
        </div>
        
        <div className="w-px h-4 bg-orange-500/30" />
        
        <div className="flex items-center gap-2">
          <FiUsers className="text-cyan-400 text-sm" />
          <span className="text-xs text-slate-300">Players</span>
          <span className="text-xs text-cyan-400 font-mono">{stats.players.toLocaleString()}</span>
        </div>
        
        <div className="w-px h-4 bg-orange-500/30" />
        
        <div className="flex items-center gap-2">
          <FiZap className="text-yellow-400 text-sm" />
          <span className="text-xs text-slate-300">Perf</span>
          <span className="text-xs text-yellow-400 font-mono">{stats.performance}%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default GameDevStatsWidget; 