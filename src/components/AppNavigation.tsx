import React from 'react';
import { Button, Flex, Container, Heading } from '../design-system';

interface AppNavigationProps {
  currentView: 'landing' | 'showcase' | 'portfolio' | 'demo';
  onViewChange: (view: 'landing' | 'showcase' | 'portfolio' | 'demo') => void;
}

export const AppNavigation: React.FC<AppNavigationProps> = ({ currentView, onViewChange }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm border-b border-neutral-200 sticky top-0 z-50">
      <Container size="2xl">
        <Flex justify="between" align="center" className="py-4">
          <Heading level={3} className="text-primary-600">
            Portfolio Design System
          </Heading>
          
          <Flex gap="sm">
            <Button
              variant={currentView === 'landing' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => onViewChange('landing')}
            >
              Home
            </Button>
            <Button
              variant={currentView === 'portfolio' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => onViewChange('portfolio')}
            >
              Portfolio
            </Button>
            <Button
              variant={currentView === 'showcase' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => onViewChange('showcase')}
            >
              Design System
            </Button>
            <Button
              variant={currentView === 'demo' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => onViewChange('demo')}
            >
              Demos
            </Button>
          </Flex>
        </Flex>
      </Container>
    </div>
  );
};
