import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../design-system/utils/classNames';
import { typography } from '../design-system/tokens/typography';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  widget?: React.ReactNode;
  className?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  widget,
  className
}) => {
  return (
    <motion.header
      className={cn(
        "relative z-10 px-6 py-4 bg-black/20 backdrop-blur-sm border-b border-cyan-500/20",
        "flex items-center justify-between",
        className
      )}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header Content */}
      <div className="flex-1">
        <motion.h1
          className={cn(
            "text-2xl font-bold text-white mb-1",
            typography.headings.h2
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            className="text-cyan-300 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {/* Widget Area */}
      {widget && (
        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          {widget}
        </motion.div>
      )}
    </motion.header>
  );
};

export default PageHeader; 