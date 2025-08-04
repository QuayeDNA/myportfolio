import React from 'react';
import { motion } from 'framer-motion';
import { statusPatterns } from '../../design-system/components/status';
import { cn } from '../../design-system/utils/classNames';

interface StatusIndicatorProps {
  variant: keyof typeof statusPatterns;
  children: React.ReactNode;
  icon?: React.ReactNode;
  showDot?: boolean;
  className?: string;
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  variant,
  children,
  icon,
  showDot = false,
  className
}) => {
  const patterns = statusPatterns[variant];
  
  return (
    <motion.div
      className={cn(patterns.base, className)}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      {icon && <div className={patterns.icon}>{icon}</div>}
      {showDot && <div className={patterns.dot} />}
      <span>{children}</span>
    </motion.div>
  );
};

export default StatusIndicator; 