import { useState } from 'react';
import { ComponentShowcase } from './components/ComponentShowcase';
import { PortfolioPageEnhanced } from './pages/PortfolioPageEnhanced';
import { LandingPage } from './pages/LandingPage';
import './App.css';

// Unified Navigation Component
const UnifiedNavigation = ({ 
  currentView, 
  onViewChange 
}: { 
  currentView: string; 
  onViewChange: (view: 'home' | 'portfolio' | 'components') => void;
}) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-neutral-900/95 backdrop-blur-sm border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <button 
            className="text-xl font-bold text-white hover:text-primary-400 transition-colors"
            onClick={() => onViewChange('home')}
          >
            David Quaye
          </button>
          
          <div className="flex gap-6">
            <button
              onClick={() => onViewChange('home')}
              className={`px-4 py-2 rounded-md transition-all ${
                currentView === 'home'
                  ? 'bg-primary-600 text-white'
                  : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => onViewChange('portfolio')}
              className={`px-4 py-2 rounded-md transition-all ${
                currentView === 'portfolio'
                  ? 'bg-primary-600 text-white'
                  : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
              }`}
            >
              Portfolio
            </button>
            <button
              onClick={() => onViewChange('components')}
              className={`px-4 py-2 rounded-md transition-all ${
                currentView === 'components'
                  ? 'bg-primary-600 text-white'
                  : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
              }`}
            >
              Design System
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'portfolio' | 'components'>('home');

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return <LandingPage onNavigate={setCurrentView} />;
      case 'portfolio':
        return <PortfolioPageEnhanced />;
      case 'components':
        return <ComponentShowcase />;
      default:
        return <LandingPage onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-900">
      <UnifiedNavigation currentView={currentView} onViewChange={setCurrentView} />
      <div className="pt-20">
        {renderCurrentView()}
      </div>
    </div>
  );
}

export default App;
