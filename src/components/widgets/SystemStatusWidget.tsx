import React from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiDatabase, FiWifi } from 'react-icons/fi';
import StatusIndicator from '../ui/StatusIndicator';

const SystemStatusWidget: React.FC = () => {
  const [systemMetrics, setSystemMetrics] = React.useState({
    cpu: 45,
    memory: 67,
    network: 23,
    security: 100
  });

  React.useEffect(() => {
    const interval = setInterval(() => {
      setSystemMetrics(prev => ({
        cpu: Math.max(20, Math.min(80, prev.cpu + (Math.random() - 0.5) * 10)),
        memory: Math.max(40, Math.min(90, prev.memory + (Math.random() - 0.5) * 8)),
        network: Math.max(10, Math.min(50, prev.network + (Math.random() - 0.5) * 6)),
        security: 100
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="flex items-center gap-4 p-3 bg-black/30 rounded-lg border border-cyan-500/20"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <FiCpu className="text-cyan-400 text-sm" />
          <span className="text-xs text-slate-300">CPU</span>
          <span className="text-xs text-cyan-400 font-mono">{Math.round(systemMetrics.cpu)}%</span>
        </div>
        
        <div className="w-px h-4 bg-cyan-500/30" />
        
        <div className="flex items-center gap-2">
          <FiDatabase className="text-purple-400 text-sm" />
          <span className="text-xs text-slate-300">MEM</span>
          <span className="text-xs text-purple-400 font-mono">{Math.round(systemMetrics.memory)}%</span>
        </div>
        
        <div className="w-px h-4 bg-cyan-500/30" />
        
        <div className="flex items-center gap-2">
          <FiWifi className="text-green-400 text-sm" />
          <span className="text-xs text-slate-300">NET</span>
          <span className="text-xs text-green-400 font-mono">{Math.round(systemMetrics.network)}%</span>
        </div>
        
        <div className="w-px h-4 bg-cyan-500/30" />
        
        <StatusIndicator variant="success" showDot>
          <span className="text-xs">SECURE</span>
        </StatusIndicator>
      </div>
    </motion.div>
  );
};

export default SystemStatusWidget; 