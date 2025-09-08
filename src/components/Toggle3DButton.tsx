import React from 'react';
import { Sparkles } from 'lucide-react';

interface Toggle3DButtonProps {
  showGlobe: boolean;
  onToggle: () => void;
  isMobile?: boolean;
}

export const Toggle3DButton: React.FC<Toggle3DButtonProps> = ({ 
  showGlobe, 
  onToggle, 
  isMobile = false 
}) => {
  if (isMobile) {
    return (
      <button
        onClick={onToggle}
        className={`p-3 rounded-xl transition-all duration-200 shadow-xl border ${
          showGlobe 
            ? 'bg-green-600 text-white border-green-500' 
            : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white border-gray-600'
        }`}
        title="Toggle 3D Project Globe"
      >
        <Sparkles size={20} />
      </button>
    );
  }

  return (
    <button
      onClick={onToggle}
      className={`flex items-center space-x-1 lg:space-x-2 px-3 lg:px-4 py-2 rounded-xl transition-all duration-300 border text-sm ${
        showGlobe 
          ? 'bg-green-600 text-white border-green-500 shadow-lg' 
          : 'bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white border-gray-600 hover:border-gray-500'
      }`}
      title="Toggle 3D Project Globe"
    >
      <Sparkles className="w-4 h-4 lg:w-5 lg:h-5" />
      <span className="hidden md:inline lg:hidden xl:inline">3D</span>
      <span className="hidden lg:inline xl:hidden">View</span>
    </button>
  );
};
