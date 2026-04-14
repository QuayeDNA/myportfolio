import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rectangular' | 'circular' | 'card';
  width?: string | number;
  height?: string | number;
  lines?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  variant = 'text',
  width,
  height,
  lines = 1,
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'circular':
        return 'rounded-full';
      case 'rectangular':
        return 'rounded-md';
      case 'card':
        return 'rounded-xl';
      case 'text':
      default:
        return 'rounded';
    }
  };

  const getDefaultSize = () => {
    switch (variant) {
      case 'circular':
        return { width: '40px', height: '40px' };
      case 'card':
        return { width: '100%', height: '200px' };
      case 'rectangular':
        return { width: '100%', height: '20px' };
      case 'text':
      default:
        return { width: '100%', height: '16px' };
    }
  };

  const defaultSize = getDefaultSize();
  const style = {
    width: width || defaultSize.width,
    height: height || defaultSize.height,
  };

  if (variant === 'text' && lines > 1) {
    return (
      <div className="space-y-2">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={`skeleton-line-${Math.random().toString(36).substring(2, 11)}-${i}`}
            className={`bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 bg-size-200 animate-shimmer ${getVariantClasses()} ${className}`}
            style={{
              ...style,
              width: i === lines - 1 ? '75%' : '100%'
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 bg-size-200 animate-shimmer ${getVariantClasses()} ${className}`}
      style={style}
    />
  );
};

interface SkeletonCardProps {
  showAvatar?: boolean;
  showTitle?: boolean;
  showDescription?: boolean;
  descriptionLines?: number;
  className?: string;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({
  showAvatar = true,
  showTitle = true,
  showDescription = true,
  descriptionLines = 3,
  className = '',
}) => {
  return (
    <div className={`p-4 space-y-4 ${className}`}>
      {showAvatar && (
        <div className="flex items-center space-x-3">
          <Skeleton variant="circular" width={48} height={48} />
          <div className="flex-1 space-y-2">
            <Skeleton width="60%" height={16} />
            <Skeleton width="40%" height={14} />
          </div>
        </div>
      )}
      
      {showTitle && (
        <Skeleton width="80%" height={20} />
      )}
      
      {showDescription && (
        <Skeleton variant="text" lines={descriptionLines} />
      )}
    </div>
  );
};
