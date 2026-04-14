import React, { useEffect, useState } from 'react';
import { useLoading } from '../../contexts/old/LoadingContext';

interface PageLoaderProps {
  children: React.ReactNode;
  loadingMessage?: string;
  minLoadTime?: number;
  dependencies?: unknown[];
}

export const PageLoader: React.FC<PageLoaderProps> = ({ 
  children, 
  loadingMessage = 'Loading page...', 
  minLoadTime = 800,
  dependencies = []
}) => {
  const { showPageLoading, hidePageLoading } = useLoading();
  const [isPageReady, setIsPageReady] = useState(false);

  useEffect(() => {
    let isMounted = true;
    
    const loadPage = async () => {
      showPageLoading(loadingMessage);
      
      // Wait for minimum load time to prevent flash
      await new Promise(resolve => setTimeout(resolve, minLoadTime));
      
      if (isMounted) {
        setIsPageReady(true);
        hidePageLoading();
      }
    };

    loadPage();

    return () => {
      isMounted = false;
      hidePageLoading();
    };
  }, [...dependencies, loadingMessage, minLoadTime, showPageLoading, hidePageLoading]);

  if (!isPageReady) {
    return null;
  }

  return (
    <div className="animate-in fade-in duration-500">
      {children}
    </div>
  );
};
