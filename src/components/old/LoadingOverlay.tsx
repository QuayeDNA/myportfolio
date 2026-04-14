import React from 'react';
import { useLoading } from '../../contexts/old/LoadingContext';

export const LoadingOverlay: React.FC = () => {
  const { isLoading, loadingMessage } = useLoading();

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-slate-800 rounded-lg p-8 shadow-xl border border-slate-700 max-w-sm mx-4">
        <div className="flex flex-col items-center space-y-4">
          {/* Simple spinning circle */}
          <div className="w-8 h-8 border-3 border-slate-600 border-t-green-500 rounded-full animate-spin"></div>
          
          {/* Loading message */}
          <p className="text-slate-300 text-center font-medium">
            {loadingMessage}
          </p>
        </div>
      </div>
    </div>
  );
};
