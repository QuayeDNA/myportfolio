import React from 'react';
import { motion } from 'framer-motion';
import { FiPalette, FiEye, FiHeart, FiTrendingUp } from 'react-icons/fi';

const DesignMetricsWidget: React.FC = () => {
  const [metrics, setMetrics] = React.useState({
    designs: 24,
    views: 1547,
    likes: 892,
    trend: 94.2
  });

  React.useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        views: prev.views + Math.floor(Math.random() * 10),
        likes: prev.likes + Math.floor(Math.random() * 3)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="flex items-center gap-4 p-3 bg-black/30 rounded-lg border border-pink-500/20"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <FiPalette className="text-pink-400 text-sm" />
          <span className="text-xs text-slate-300">Designs</span>
          <span className="text-xs text-pink-400 font-mono">{metrics.designs}</span>
        </div>
        
        <div className="w-px h-4 bg-pink-500/30" />
        
        <div className="flex items-center gap-2">
          <FiEye className="text-cyan-400 text-sm" />
          <span className="text-xs text-slate-300">Views</span>
          <span className="text-xs text-cyan-400 font-mono">{metrics.views.toLocaleString()}</span>
        </div>
        
        <div className="w-px h-4 bg-pink-500/30" />
        
        <div className="flex items-center gap-2">
          <FiHeart className="text-red-400 text-sm" />
          <span className="text-xs text-slate-300">Likes</span>
          <span className="text-xs text-red-400 font-mono">{metrics.likes}</span>
        </div>
        
        <div className="w-px h-4 bg-pink-500/30" />
        
        <div className="flex items-center gap-2">
          <FiTrendingUp className="text-green-400 text-sm" />
          <span className="text-xs text-slate-300">Trend</span>
          <span className="text-xs text-green-400 font-mono">{metrics.trend}%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default DesignMetricsWidget; 