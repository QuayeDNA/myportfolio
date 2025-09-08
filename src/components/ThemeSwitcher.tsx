import React, { useState } from 'react';
import { Palette, Check, Sparkles } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface ThemeSwitcherProps {
  onClose?: () => void;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ onClose }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentTheme, themes, setTheme } = useTheme();

  const handleThemeSelect = (theme: typeof themes[0]) => {
    setTheme(theme);
    setIsOpen(false);
    onClose?.();
  };

  // If onClose is provided, this is being used as a dropdown, so show the content directly
  if (onClose) {
    return (
      <div className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden w-80">
        {/* Header */}
        <div className="p-4 border-b border-gray-700 bg-gray-800/50">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            <h3 className="font-semibold text-white">Choose Your Vibe</h3>
          </div>
          <p className="text-sm text-gray-400 mt-1">Select a theme that matches your style</p>
        </div>

        {/* Theme Options */}
        <div className="p-2 max-h-96 overflow-y-auto">
          {themes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => handleThemeSelect(theme)}
              className={`w-full p-4 rounded-xl transition-all duration-300 group relative overflow-hidden ${
                currentTheme.id === theme.id
                  ? 'bg-gray-700 border-2'
                  : 'hover:bg-gray-800 border-2 border-transparent'
              }`}
              style={{
                borderColor: currentTheme.id === theme.id ? 'var(--color-primary)' : 'transparent'
              }}
            >
              {/* Background Preview */}
              <div 
                className={`absolute inset-0 bg-gradient-to-br ${theme.gradients.primary} opacity-5 group-hover:opacity-10 transition-opacity`}
              />
              
              <div className="relative flex items-center space-x-3">
                {/* Color Preview */}
                <div className="flex space-x-1">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: theme.colors.primary }}
                  />
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: theme.colors.secondary }}
                  />
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: theme.colors.accent }}
                  />
                </div>

                {/* Theme Info */}
                <div className="flex-1 text-left">
                  <div className="font-medium text-white flex items-center space-x-2">
                    <span>{theme.name}</span>
                    {currentTheme.id === theme.id && (
                      <Check className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
                    )}
                  </div>
                  <div className="text-sm text-gray-400">{theme.description}</div>
                </div>

                {/* Gradient Preview */}
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${theme.gradients.primary} shadow-lg`} />
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-700 bg-gray-800/30">
          <p className="text-xs text-gray-400 text-center">
            Theme preference is saved automatically
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Theme Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-xl transition-all duration-300 text-white border border-gray-600 hover:border-gray-500"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-primary)',
        }}
        title="Switch Theme"
      >
        <Palette className="w-5 h-5" />
        <span className="hidden sm:inline font-medium">{currentTheme.name}</span>
        <div 
          className="w-4 h-4 rounded-full border-2 border-gray-400"
          style={{ backgroundColor: currentTheme.colors.primary }}
        />
      </button>

      {/* Theme Selector Dropdown */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden z-50 w-80">
          {/* Header */}
          <div className="p-4 border-b border-gray-700 bg-gray-800/50">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <h3 className="font-semibold text-white">Choose Your Vibe</h3>
            </div>
            <p className="text-sm text-gray-400 mt-1">Select a theme that matches your style</p>
          </div>

          {/* Theme Options */}
          <div className="p-2 max-h-96 overflow-y-auto">
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => handleThemeSelect(theme)}
                className={`w-full p-4 rounded-xl transition-all duration-300 group relative overflow-hidden ${
                  currentTheme.id === theme.id
                    ? 'bg-gray-700 border-2'
                    : 'hover:bg-gray-800 border-2 border-transparent'
                }`}
                style={{
                  borderColor: currentTheme.id === theme.id ? 'var(--color-primary)' : 'transparent'
                }}
              >
                {/* Background Preview */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${theme.gradients.primary} opacity-5 group-hover:opacity-10 transition-opacity`}
                />
                
                <div className="relative flex items-center space-x-3">
                  {/* Color Preview */}
                  <div className="flex space-x-1">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.colors.primary }}
                    />
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.colors.secondary }}
                    />
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.colors.accent }}
                    />
                  </div>

                  {/* Theme Info */}
                  <div className="flex-1 text-left">
                    <div className="font-medium text-white flex items-center space-x-2">
                      <span>{theme.name}</span>
                      {currentTheme.id === theme.id && (
                        <Check className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
                      )}
                    </div>
                    <div className="text-sm text-gray-400">{theme.description}</div>
                  </div>

                  {/* Gradient Preview */}
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${theme.gradients.primary} shadow-lg`} />
                </div>
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-gray-700 bg-gray-800/30">
            <p className="text-xs text-gray-400 text-center">
              Theme preference is saved automatically
            </p>
          </div>
        </div>
      )}

      {/* Click outside to close */}
      {isOpen && (
        <button 
          className="fixed inset-0 z-40 bg-transparent border-0 p-0 cursor-default" 
          onClick={() => setIsOpen(false)}
          aria-label="Close theme selector"
        />
      )}
    </div>
  );
};
