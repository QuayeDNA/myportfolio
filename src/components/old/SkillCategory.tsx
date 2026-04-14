import React from 'react';
import { ProgressBar } from './ProgressBar';

interface SkillCategoryProps {
  title: string;
  skills: Array<{
    id: string;
    name: string;
    level: number;
  }>;
  className?: string;
}

export const SkillCategory: React.FC<SkillCategoryProps> = ({ 
  title, 
  skills, 
  className = '' 
}) => {
  return (
    <div className={`mb-6 ${className}`}>
      <h3 className="text-lg font-semibold text-green-300 mb-3 text-center">
        {title}
      </h3>
      <div className="space-y-2">
        {skills.map((skill) => (
          <ProgressBar
            key={skill.id}
            skill={skill.name}
            level={skill.level}
          />
        ))}
      </div>
    </div>
  );
};
