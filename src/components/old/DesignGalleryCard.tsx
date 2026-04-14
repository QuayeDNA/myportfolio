import React from 'react';
import { Star } from 'lucide-react';
import { Project } from '../../types/project';
import { LazyImage } from './LazyImage';

interface DesignGalleryCardProps {
  project: Project;
  onClick: () => void;
}

export const DesignGalleryCard: React.FC<DesignGalleryCardProps> = ({ 
  project, 
  onClick 
}) => {
  const getAspectRatio = () => {
    switch (project.orientation) {
      case 'portrait':
        return 'aspect-[3/4]';
      case 'landscape':
        return 'aspect-[4/3]';
      case 'square':
        return 'aspect-square';
      default:
        return 'aspect-[4/3]';
    }
  };

  const getColumnSpan = () => {
    // For Pinterest-style layout
    switch (project.orientation) {
      case 'landscape':
        return 'md:col-span-2'; // Wide images take 2 columns
      default:
        return 'col-span-1'; // Portrait and square take 1 column
    }
  };

  return (
    <div className={`group cursor-pointer relative overflow-hidden rounded-2xl hover:transform hover:scale-[1.02] transition-all duration-300 hover:shadow-2xl ${getColumnSpan()}`}>
      <button 
        className={`w-full h-full relative overflow-hidden rounded-2xl ${getAspectRatio()}`}
        onClick={onClick}
      >
        {/* Main Image */}
        <LazyImage
          src={project.images[0]}
          alt={project.title}
          className="w-full h-full group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Gradient Overlay - subtle, only on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Featured Badge - More compact on mobile */}
        {project.featured && (
          <div className="absolute top-1.5 md:top-3 left-1.5 md:left-3 bg-yellow-500 text-black px-1.5 md:px-3 py-0.5 md:py-1.5 rounded-full text-[10px] md:text-xs font-bold flex items-center space-x-0.5 md:space-x-1 shadow-lg">
            <Star className="w-2 h-2 md:w-3 md:h-3 fill-current" />
            <span className="hidden md:inline">Featured</span>
          </div>
        )}

        {/* Minimal Info Overlay - More compact for mobile */}
        <div className="absolute bottom-0 left-0 right-0 p-2 md:p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <div className="text-white">
            <h3 className="font-semibold text-sm md:text-lg mb-0.5 md:mb-1 drop-shadow-lg line-clamp-1 md:line-clamp-none">
              {project.title}
            </h3>
            <p className="text-xs md:text-sm text-gray-200 line-clamp-1 md:line-clamp-2 drop-shadow-md hidden md:block">
              {project.shortDescription}
            </p>
            
            {/* Year and Category - More compact on mobile */}
            <div className="flex items-center justify-between mt-1 md:mt-2">
              <span className="text-[10px] md:text-xs text-gray-300 bg-black/30 px-1.5 md:px-2 py-0.5 md:py-1 rounded-full backdrop-blur-sm">
                {project.year}
              </span>
              <div className="flex space-x-0.5 md:space-x-1">
                {project.technologies.slice(0, 1).map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] md:text-xs text-gray-200 bg-black/30 px-1.5 md:px-2 py-0.5 md:py-1 rounded-full backdrop-blur-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Hover Effect Border */}
        <div className="absolute inset-0 rounded-2xl ring-2 ring-transparent group-hover:ring-green-400/50 transition-all duration-300" />
      </button>
    </div>
  );
};
