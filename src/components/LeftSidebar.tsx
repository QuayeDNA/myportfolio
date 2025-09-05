import React from 'react';
import { Phone, Mail, Github, Linkedin, X } from 'lucide-react';
import { SkillCarousel } from './SkillCarousel';
import { skillsByCategory, contactInfo } from '../constants/data';

interface LeftSidebarProps {
  onClose?: () => void;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({ onClose }) => {
  return (
    <div className="w-full h-full bg-gradient-to-b from-green-800 to-green-900 text-white overflow-y-auto">
      <div className="p-4 md:p-6 lg:p-8">
        {/* Mobile Close Button */}
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden absolute top-4 right-4 text-white hover:text-green-300 transition-colors"
          >
            <X size={24} />
          </button>
        )}

        {/* Profile Section */}
        <div className="text-center mb-6 lg:mb-8">
          {/* Profile Photo */}
          <div className="w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 mx-auto mb-4 lg:mb-6 rounded-full overflow-hidden border-4 border-green-600 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Name and Title */}
          <h1 className="text-lg md:text-xl lg:text-2xl font-bold mb-2">QUAYE DAVID NII AYITEY</h1>
          <p className="text-green-200 text-xs md:text-sm mb-4 lg:mb-6 leading-relaxed">
            Graphic Designer, UI/UX Designer, Frontend Developer & Game Developer
          </p>
          
          {/* Contact Info */}
          <div className="space-y-2 lg:space-y-3 text-xs md:text-sm">
            <div className="flex items-center justify-center space-x-2">
              <Phone size={14} className="text-green-300 flex-shrink-0" />
              <span>{contactInfo.phone}</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Mail size={14} className="text-green-300 flex-shrink-0" />
              <span className="break-all text-xs">{contactInfo.email}</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Github size={14} className="text-green-300 flex-shrink-0" />
              <span className="break-all">{contactInfo.github}</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Linkedin size={14} className="text-green-300 flex-shrink-0" />
              <span className="break-all">{contactInfo.linkedin}</span>
            </div>
          </div>
        </div>

        {/* Skills Section with Carousel */}
        <div className="mb-6 lg:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-4 lg:mb-6 text-center">Skills</h2>
          
          <SkillCarousel 
            skillCategories={skillsByCategory}
            className="mb-6"
          />
        </div>

        {/* References Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-center">References</h2>
          <p className="text-center text-green-200 text-sm">
            Available on Request
          </p>
        </div>

        {/* Hobbies Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-center">Hobbies</h2>
          <div className="flex flex-wrap justify-center gap-2">
            <span className="bg-green-700 px-3 py-1 rounded-full text-xs">Gaming</span>
            <span className="bg-green-700 px-3 py-1 rounded-full text-xs">Music</span>
            <span className="bg-green-700 px-3 py-1 rounded-full text-xs">Designing</span>
            <span className="bg-green-700 px-3 py-1 rounded-full text-xs">Pixel Art</span>
            <span className="bg-green-700 px-3 py-1 rounded-full text-xs">Game Dev</span>
          </div>
        </div>
      </div>
    </div>
  );
};
