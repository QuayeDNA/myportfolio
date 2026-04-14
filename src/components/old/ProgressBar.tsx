import React from 'react';

interface ProgressBarProps {
  skill: string;
  level: number;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ 
  skill, 
  level, 
  className = '' 
}) => {
  return (
    <div className={`mb-3 lg:mb-4 ${className}`}>
      <div className="flex justify-between items-center mb-1.5 lg:mb-2">
        <span className="text-xs lg:text-sm font-medium text-white truncate pr-2">
          {skill}
        </span>
        <span className="text-xs text-gray-300 flex-shrink-0">
          {level}%
        </span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-1.5 lg:h-2">
        <div
          className="bg-gradient-to-r from-green-400 to-green-600 h-1.5 lg:h-2 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
};
