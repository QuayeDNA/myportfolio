import * as React from 'react';
import { cn } from '../utils/classNames';

interface AngledBorderProps {
  children: React.ReactNode;
  className?: string;
  borderColor?: string;
  backgroundColor?: string;
  cornerSize?: number;
  borderWidth?: number;
  variant?: 'default' | 'terminal' | 'cyberpunk';
  backgroundDesignVariant?: 'solid' | 'glass';
}

const AngledBorder: React.FC<AngledBorderProps> = ({
  children,
  className,
  borderColor = 'rgb(6 182 212 / 0.4)', // cyan-400 with opacity
  backgroundColor = 'rgb(15 23 42 / 0.95)', // slate-900 with opacity
  cornerSize = 12,
  borderWidth = 1,
  variant = 'default'
}) => {
  const getClipPath = () => {
    const cs = cornerSize;
    return `polygon(0 0, calc(100% - ${cs}px) 0, 100% ${cs}px, 100% 100%, ${cs}px 100%, 0 calc(100% - ${cs}px))`;
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'terminal':
        return {
          borderColor: 'rgb(34 197 94 / 0.4)', // green-400
          backgroundColor: 'rgb(15 23 42 / 0.98)',
          shadow: '0 0 20px rgba(34, 197, 94, 0.3)',
        };
      case 'cyberpunk':
        return {
          borderColor: 'linear-gradient(135deg, rgb(6 182 212 / 0.4), rgb(139 92 246 / 0.4))',
          backgroundColor: 'rgb(15 23 42 / 0.95)',
          shadow: '0 0 25px rgba(6, 182, 212, 0.4)',
        };
      default:
        return {
          borderColor,
          backgroundColor,
          shadow: '0 0 15px rgba(6, 182, 212, 0.2)',
        };
    }
  };

  const variantStyles = getVariantStyles();

  return (
    <div
      className={cn('relative', className)}
      style={{
        clipPath: getClipPath(),
      }}
    >
      {/* Border Layer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: typeof variantStyles.borderColor === 'string' && variantStyles.borderColor.includes('gradient')
            ? variantStyles.borderColor
            : `linear-gradient(135deg, ${variantStyles.borderColor}, ${variantStyles.borderColor})`,
          clipPath: getClipPath(),
          padding: `${borderWidth}px`,
          boxShadow: variantStyles.shadow,
        }}
      >
        {/* Background Layer */}
        <div
          className="w-full h-full"
          style={{
            backgroundColor: variantStyles.backgroundColor,
            clipPath: getClipPath(),
          }}
        />
      </div>

      {/* Content Layer */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default AngledBorder; 