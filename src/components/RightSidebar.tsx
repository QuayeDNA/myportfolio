import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { User, GraduationCap, Briefcase, Code, Mail, Palette, Command } from 'lucide-react';
import { navigationItems } from '../constants/data';
import { ThemeSwitcher } from './ThemeSwitcher';
import { useCommandPalette } from '../contexts/CommandPaletteContext';

// Icon mapping
const iconMap = {
  User,
  GraduationCap,
  Briefcase,
  Code,
  Mail,
};

interface RightSidebarProps {
  isMobile?: boolean;
}

export const RightSidebar: React.FC<RightSidebarProps> = ({ isMobile = false }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { openCommandPalette } = useCommandPalette();
  const [showThemePicker, setShowThemePicker] = useState(false);

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  if (isMobile) {
    return (
      <div className="w-full bg-surface border-t border-gray-700" style={{ backgroundColor: 'var(--color-surface)' }}>
        <nav className="flex justify-around items-center py-2">
          {navigationItems.map((item) => {
            const IconComponent = iconMap[item.icon as keyof typeof iconMap];
            const isActive = location.pathname === item.path;
            
            return (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
                style={isActive ? { color: 'var(--color-primary)' } : {}}
                title={item.label}
              >
                <IconComponent size={20} />
                <span className="text-xs mt-1 text-center leading-tight">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center py-4 bg-surface" style={{ backgroundColor: 'var(--color-surface)' }}>
      {/* Command Palette Button */}
      <div className="mb-4">
        <button
          onClick={openCommandPalette}
          className="p-3 rounded-xl transition-all duration-200 bg-gray-700 text-gray-300 hover:text-white group relative"
          style={{ 
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-primary)',
            border: '1px solid transparent'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-primary)';
            e.currentTarget.style.color = 'var(--color-primary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'transparent';
            e.currentTarget.style.color = 'var(--color-text-secondary)';
          }}
          title="Command Palette (Ctrl+K)"
        >
          <Command size={24} />
          
          {/* Tooltip */}
          <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
            Command Palette (⌘K)
            <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
          </div>
        </button>
      </div>

      {/* Theme Switcher */}
      <div className="mb-6">
        <div className="relative">
          <button
            onClick={() => setShowThemePicker(!showThemePicker)}
            className="p-3 rounded-xl transition-all duration-200 bg-gray-700 text-gray-300 hover:text-white group relative"
            style={{ 
              backgroundColor: 'var(--color-surface)',
              borderColor: showThemePicker ? 'var(--color-primary)' : 'transparent',
              border: '1px solid',
              color: showThemePicker ? 'var(--color-primary)' : 'var(--color-text-secondary)'
            }}
            onMouseEnter={(e) => {
              if (!showThemePicker) {
                e.currentTarget.style.borderColor = 'var(--color-primary)';
                e.currentTarget.style.color = 'var(--color-primary)';
              }
            }}
            onMouseLeave={(e) => {
              if (!showThemePicker) {
                e.currentTarget.style.borderColor = 'transparent';
                e.currentTarget.style.color = 'var(--color-text-secondary)';
              }
            }}
            title="Theme Switcher"
          >
            <Palette size={24} />
            
            {/* Tooltip */}
            <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
              Theme Switcher
              <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
            </div>
          </button>
          
          {/* Theme Picker Dropdown */}
          {showThemePicker && (
            <div className="absolute right-full mr-3 top-0 z-50">
              <ThemeSwitcher onClose={() => setShowThemePicker(false)} />
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col space-y-4">
        {navigationItems.map((item) => {
          const IconComponent = iconMap[item.icon as keyof typeof iconMap];
          const isActive = location.pathname === item.path;
          
          return (
            <div key={item.id} className="relative group">
              <button
                onClick={() => handleNavigation(item.path)}
                className="p-3 rounded-xl transition-all duration-200"
                style={{
                  backgroundColor: isActive ? 'var(--color-primary)' : 'var(--color-surface)',
                  color: isActive ? '#ffffff' : 'var(--color-text-secondary)',
                  border: `1px solid ${isActive ? 'var(--color-primary)' : 'transparent'}`
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = 'var(--color-primary)';
                    e.currentTarget.style.color = 'var(--color-primary)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = 'transparent';
                    e.currentTarget.style.color = 'var(--color-text-secondary)';
                  }
                }}
                title={item.tooltip}
              >
                <IconComponent size={24} />
              </button>
              
              {/* Tooltip */}
              <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                {item.tooltip}
                <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );
};
