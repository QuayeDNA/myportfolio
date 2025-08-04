import React from 'react';
import { motion } from 'framer-motion';
import { indicatorPatterns } from '../../design-system/components/indicators';
import { cn } from '../../design-system/utils/classNames';

interface ProgressBarProps {
  progress: number;
  variant?: 'primary' | 'terminal';
  showLabel?: boolean;
  label?: string;
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  variant = 'primary',
  showLabel = true,
  label = 'Progress',
  className
}) => {
  const patterns = indicatorPatterns.progress;
  const barClass = variant === 'terminal' ? patterns.terminalBar : patterns.bar;
  const containerClass = variant === 'terminal' ? patterns.terminal : patterns.base;
  
  return (
    <div className={cn(containerClass, className)}>
      {showLabel && (
        <div className="flex justify-between text-xs text-slate-400 mb-2">
          <span>{label}</span>
          <span>{Math.round(progress)}%</span>
        </div>
      )}
      
      <motion.div
        className={cn(barClass, 'h-2')}
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />
    </div>
  );
};

export default ProgressBar; 