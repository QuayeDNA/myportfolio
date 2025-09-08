import React, { useState } from 'react';
import { LeftSidebar } from '../components/LeftSidebar';
import { RightSidebar } from '../components/RightSidebar';
import { Menu, X, Command, Palette } from 'lucide-react';
import { useCommandPalette } from '../contexts/CommandPaletteContext';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showMobileTheme, setShowMobileTheme] = useState(false);
  const { openCommandPalette } = useCommandPalette();

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'var(--color-background)' }}>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-surface border-b border-gray-700 px-4 py-3" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl text-white transition-all duration-200 shadow-xl border"
            style={{ 
              backgroundColor: 'var(--color-primary)',
              borderColor: 'var(--color-primary)'
            }}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Mobile Controls */}
          <div className="flex items-center space-x-3">
            {/* Command Palette */}
            <button
              onClick={openCommandPalette}
              className="p-2 rounded-xl transition-all duration-200 border"
              style={{ 
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-primary)',
                color: 'var(--color-text-secondary)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-text-secondary)';
              }}
              title="Command Palette"
            >
              <Command size={20} />
            </button>

            {/* Theme Switcher */}
            <button
              onClick={() => setShowMobileTheme(!showMobileTheme)}
              className="p-2 rounded-xl transition-all duration-200 border"
              style={{ 
                backgroundColor: 'var(--color-surface)',
                borderColor: showMobileTheme ? 'var(--color-primary)' : 'transparent',
                color: showMobileTheme ? 'var(--color-primary)' : 'var(--color-text-secondary)'
              }}
              onMouseEnter={(e) => {
                if (!showMobileTheme) {
                  e.currentTarget.style.color = 'var(--color-primary)';
                  e.currentTarget.style.borderColor = 'var(--color-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (!showMobileTheme) {
                  e.currentTarget.style.color = 'var(--color-text-secondary)';
                  e.currentTarget.style.borderColor = 'transparent';
                }
              }}
              title="Theme Switcher"
            >
              <Palette size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <button 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Left Sidebar - Profile & Skills */}
      <div className={`
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 
        fixed
        w-80 md:w-72 sm:w-64
        h-screen 
        z-40 
        transition-transform duration-300 ease-in-out
        overflow-y-auto
        pt-16 lg:pt-0
      `} style={{ background: `linear-gradient(to bottom, var(--color-primary), var(--color-secondary))` }}>
        <LeftSidebar onClose={() => setIsMobileMenuOpen(false)} />
      </div>
      
      {/* Main Content Area */}
      <div className="flex-1 lg:ml-80 lg:mr-20">
        <main className="min-h-screen overflow-y-auto pt-16 lg:pt-0" style={{ backgroundColor: 'var(--color-background)' }}>
          {children}
        </main>
      </div>
      
      {/* Right Sidebar - Navigation */}
      <div className="hidden lg:block fixed right-0 w-20 border-l border-gray-700 h-screen z-30" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-primary)' }}>
        <RightSidebar />
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 border-t border-gray-700 z-40" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-primary)' }}>
        <RightSidebar isMobile />
      </div>
    </div>
  );
};
