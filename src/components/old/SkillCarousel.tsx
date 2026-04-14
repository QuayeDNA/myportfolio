import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProgressBar } from './ProgressBar';

interface SkillCarouselProps {
  skillCategories: {
    [key: string]: Array<{
      id: string;
      name: string;
      level: number;
    }>;
  };
  className?: string;
}

const categoryLabels = {
  design: 'Design Skills',
  software: 'Software Development',
  technical: 'Technical Skills',
  gamedev: 'Game Development'
};

export const SkillCarousel: React.FC<SkillCarouselProps> = ({ 
  skillCategories, 
  className = '' 
}) => {
  const categoryKeys = Object.keys(skillCategories);
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
  
  const currentCategoryKey = categoryKeys[currentCategoryIndex];
  const currentCategoryLabel = categoryLabels[currentCategoryKey as keyof typeof categoryLabels];
  const currentSkills = skillCategories[currentCategoryKey];

  const goToPrevious = () => {
    setCurrentCategoryIndex((prev) => 
      prev === 0 ? categoryKeys.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentCategoryIndex((prev) => 
      prev === categoryKeys.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className={`${className}`}>
      {/* Category Navigation Header */}
      <div className="flex items-center justify-between mb-3 lg:mb-4">
        <button
          onClick={goToPrevious}
          className="p-1.5 lg:p-2 text-green-300 hover:text-white hover:bg-green-700 rounded-lg transition-all duration-200 flex-shrink-0"
          aria-label="Previous category"
        >
          <ChevronLeft size={16} className="lg:w-5 lg:h-5" />
        </button>
        
        <h3 className="text-base lg:text-lg font-semibold text-green-300 text-center flex-1 px-2 lg:px-4 truncate">
          {currentCategoryLabel}
        </h3>
        
        <button
          onClick={goToNext}
          className="p-1.5 lg:p-2 text-green-300 hover:text-white hover:bg-green-700 rounded-lg transition-all duration-200 flex-shrink-0"
          aria-label="Next category"
        >
          <ChevronRight size={16} className="lg:w-5 lg:h-5" />
        </button>
      </div>

      {/* Category Indicators */}
      <div className="flex justify-center space-x-1.5 lg:space-x-2 mb-4 lg:mb-6">
        {categoryKeys.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentCategoryIndex(index)}
            className={`w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full transition-all duration-200 ${
              index === currentCategoryIndex 
                ? 'bg-green-400 scale-110' 
                : 'bg-gray-600 hover:bg-gray-500'
            }`}
          />
        ))}
      </div>

      {/* Skills List with Animation */}
      <div 
        key={currentCategoryKey}
        className="space-y-2 lg:space-y-3 min-h-[240px] lg:min-h-[280px] animate-fadeIn"
      >
        {currentSkills.map((skill, index) => (
          <div
            key={skill.id}
            className="animate-slideInUp"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <ProgressBar
              skill={skill.name}
              level={skill.level}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
