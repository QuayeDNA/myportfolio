import React, { useState } from 'react';
import { LeftSidebar } from '../components/LeftSidebar';
import { RightSidebar } from '../components/RightSidebar';
import { ThemeSwitcher } from '../components/ThemeSwitcher';
import { Menu, X, Command } from 'lucide-react';
import { useCommandPalette } from '../contexts/CommandPaletteContext';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openCommandPalette } = useCommandPalette();

  return (
    <div className="flex min-h-screen bg-gray-900">
      {/* Top Bar with Controls */}
      <div className="fixed top-0 right-0 z-50 flex items-center gap-3 p-4">
        {/* Command Palette Trigger */}
        <button
          onClick={openCommandPalette}
          className="hidden lg:flex items-center space-x-2 px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-xl transition-all duration-300 text-gray-300 hover:text-white border border-gray-600 hover:border-gray-500"
          title="Open Command Palette (Ctrl+K)"
        >
          <Command className="w-4 h-4" />
          <kbd className="px-1.5 py-0.5 bg-gray-700 rounded text-xs">⌘K</kbd>
        </button>

        {/* Theme Switcher */}
        <ThemeSwitcher />
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-green-600 p-3 rounded-xl text-white hover:bg-green-700 transition-all duration-200 shadow-xl border border-green-500"
      >
        {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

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
        bg-gradient-to-b from-green-800 to-green-900 
        h-screen 
        z-40 
        transition-transform duration-300 ease-in-out
        overflow-y-auto
      `}>
        <LeftSidebar onClose={() => setIsMobileMenuOpen(false)} />
      </div>
      
      {/* Main Content Area */}
      <div className="flex-1 lg:ml-80 lg:mr-20">
        <main className="min-h-screen overflow-y-auto pt-16 lg:pt-0">
          {children}
        </main>
      </div>
      
      {/* Right Sidebar - Navigation */}
      <div className="hidden lg:block fixed right-0 w-20 bg-gray-800 border-l border-gray-700 h-screen z-30">
        <RightSidebar />
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 z-40">
        <RightSidebar isMobile />
      </div>
    </div>
  );
};
