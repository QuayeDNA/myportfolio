import React from 'react';
import { Phone, Mail, ExternalLink, X } from 'lucide-react';
import { SkillCarousel } from './SkillCarousel';
import { skillsByCategory, contactInfo } from '../constants/data';

interface LeftSidebarProps {
  onClose?: () => void;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({ onClose }) => {
  return (
    <div className="w-full h-full text-white overflow-y-auto" style={{ background: `linear-gradient(to bottom, var(--color-primary), var(--color-secondary))` }}>
      <div className="p-4 md:p-6 lg:p-8">
        {/* Mobile Close Button */}
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden absolute top-4 right-4 text-white hover:text-gray-200 transition-colors"
            style={{ color: 'var(--color-text)' }}
          >
            <X size={24} />
          </button>
        )}

        {/* Profile Section */}
        <div className="text-center mb-6 lg:mb-8">
          {/* Profile Photo */}
          <div className="w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 mx-auto mb-4 lg:mb-6 rounded-full overflow-hidden border-4 shadow-lg" style={{ borderColor: 'var(--color-accent)' }}>
            <img
              src="/assets/profile.png"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Name and Title */}
          <h1 className="text-lg md:text-xl lg:text-2xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>QUAYE DAVID NII AYITEY</h1>
          <p className="text-xs md:text-sm mb-4 lg:mb-6 leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
            Graphic Designer, UI/UX Designer, Frontend Developer & Game Developer
          </p>
          
          {/* Contact Info */}
          <div className="space-y-2 lg:space-y-3 text-xs md:text-sm">
            <div className="flex items-center justify-center space-x-2">
              <Phone size={14} className="flex-shrink-0" style={{ color: 'var(--color-accent)' }} />
              <span style={{ color: 'var(--color-text)' }}>{contactInfo.phone}</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Mail size={14} className="flex-shrink-0" style={{ color: 'var(--color-accent)' }} />
              <span className="break-all text-xs" style={{ color: 'var(--color-text)' }}>{contactInfo.email}</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <ExternalLink size={14} className="flex-shrink-0" style={{ color: 'var(--color-accent)' }} />
              <span className="break-all" style={{ color: 'var(--color-text)' }}>{contactInfo.github}</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <ExternalLink size={14} className="flex-shrink-0" style={{ color: 'var(--color-accent)' }} />
              <span className="break-all" style={{ color: 'var(--color-text)' }}>{contactInfo.linkedin}</span>
            </div>
          </div>
        </div>

        {/* Skills Section with Carousel */}
        <div className="mb-6 lg:mb-8">
          <h2 className="text-lg md:text-xl font-bold mb-4 lg:mb-6 text-center" style={{ color: 'var(--color-text)' }}>Skills</h2>
          
          <SkillCarousel 
            skillCategories={skillsByCategory}
            className="mb-6"
          />
        </div>

        {/* References Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-center" style={{ color: 'var(--color-text)' }}>References</h2>
          <p className="text-center text-sm" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
            Available on Request
          </p>
        </div>

        {/* Hobbies Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-center" style={{ color: 'var(--color-text)' }}>Hobbies</h2>
          <div className="flex flex-wrap justify-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs" style={{ backgroundColor: 'var(--color-accent)', color: '#ffffff' }}>Gaming</span>
            <span className="px-3 py-1 rounded-full text-xs" style={{ backgroundColor: 'var(--color-accent)', color: '#ffffff' }}>Music</span>
            <span className="px-3 py-1 rounded-full text-xs" style={{ backgroundColor: 'var(--color-accent)', color: '#ffffff' }}>Designing</span>
            <span className="px-3 py-1 rounded-full text-xs" style={{ backgroundColor: 'var(--color-accent)', color: '#ffffff' }}>Pixel Art</span>
            <span className="px-3 py-1 rounded-full text-xs" style={{ backgroundColor: 'var(--color-accent)', color: '#ffffff' }}>Game Dev</span>
          </div>
        </div>
      </div>
    </div>
  );
};
