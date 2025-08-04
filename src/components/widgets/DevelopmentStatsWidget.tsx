import React from 'react';
import { motion } from 'framer-motion';
import { FiGitBranch, FiCode, FiCheckCircle, FiClock } from 'react-icons/fi';

const DevelopmentStatsWidget: React.FC = () => {
  const [stats, setStats] = React.useState({
    commits: 127,
    lines: 15420,
    projects: 8,
    uptime: 99.8
  });

  React.useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        commits: prev.commits + Math.floor(Math.random() * 3),
        lines: prev.lines + Math.floor(Math.random() * 50)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="flex items-center gap-4 p-3 bg-black/30 rounded-lg border border-purple-500/20"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <FiGitBranch className="text-purple-400 text-sm" />
          <span className="text-xs text-slate-300">Commits</span>
          <span className="text-xs text-purple-400 font-mono">{stats.commits}</span>
        </div>
        
        <div className="w-px h-4 bg-purple-500/30" />
        
        <div className="flex items-center gap-2">
          <FiCode className="text-cyan-400 text-sm" />
          <span className="text-xs text-slate-300">Lines</span>
          <span className="text-xs text-cyan-400 font-mono">{stats.lines.toLocaleString()}</span>
        </div>
        
        <div className="w-px h-4 bg-purple-500/30" />
        
        <div className="flex items-center gap-2">
          <FiCheckCircle className="text-green-400 text-sm" />
          <span className="text-xs text-slate-300">Projects</span>
          <span className="text-xs text-green-400 font-mono">{stats.projects}</span>
        </div>
        
        <div className="w-px h-4 bg-purple-500/30" />
        
        <div className="flex items-center gap-2">
          <FiClock className="text-orange-400 text-sm" />
          <span className="text-xs text-slate-300">Uptime</span>
          <span className="text-xs text-orange-400 font-mono">{stats.uptime}%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default DevelopmentStatsWidget; 