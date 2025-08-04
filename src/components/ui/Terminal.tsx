import React from 'react';
import { motion } from 'framer-motion';
import { terminalPatterns } from '../../design-system/components/terminals';
import { cn } from '../../design-system/utils/classNames';

interface TerminalProps {
  variant?: keyof typeof terminalPatterns;
  header?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  showGlow?: boolean;
}

const Terminal: React.FC<TerminalProps> = ({
  variant = 'primary',
  header,
  children,
  className,
  showGlow = false
}) => {
  const patterns = terminalPatterns[variant];
  
  return (
    <motion.div
      className={cn(patterns.base, className)}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      {showGlow && patterns.glow && (
        <div className={patterns.glow} />
      )}
      
      {header && (
        <div className={patterns.header}>
          {header}
        </div>
      )}
      
      <div className={patterns.body}>
        {children}
      </div>
    </motion.div>
  );
};

export default Terminal; 