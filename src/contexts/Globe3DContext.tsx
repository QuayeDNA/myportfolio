import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';

interface Globe3DContextType {
  showGlobe: boolean;
  setShowGlobe: (show: boolean) => void;
  toggleGlobe: () => void;
}

const Globe3DContext = createContext<Globe3DContextType | undefined>(undefined);

export const useGlobe3D = () => {
  const context = useContext(Globe3DContext);
  if (context === undefined) {
    throw new Error('useGlobe3D must be used within a Globe3DProvider');
  }
  return context;
};

interface Globe3DProviderProps {
  children: ReactNode;
}

export const Globe3DProvider: React.FC<Globe3DProviderProps> = ({ children }) => {
  const [showGlobe, setShowGlobe] = useState(false);

  const toggleGlobe = () => {
    setShowGlobe(prev => !prev);
  };

  const value = useMemo(() => ({
    showGlobe,
    setShowGlobe,
    toggleGlobe,
  }), [showGlobe]);

  return (
    <Globe3DContext.Provider value={value}>
      {children}
    </Globe3DContext.Provider>
  );
};
