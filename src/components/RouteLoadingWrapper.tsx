import React from 'react';

interface RouteLoadingWrapperProps {
  children: React.ReactNode;
}

export const RouteLoadingWrapper: React.FC<RouteLoadingWrapperProps> = ({ children }) => {
  // Simplified - no automatic loading on route changes to prevent stuck loading
  return <>{children}</>;
};
