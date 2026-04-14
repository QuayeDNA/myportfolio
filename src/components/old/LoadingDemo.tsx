import React, { useState } from 'react';
import { useLoading } from '../../contexts/old/LoadingContext';
import { useAsyncLoading } from '../../hooks/old/useAsyncLoading';
import { Skeleton, SkeletonCard } from '../components/Skeleton';

export const LoadingDemo: React.FC = () => {
  const { showPageLoading, hidePageLoading } = useLoading();
  const [showSkeletons, setShowSkeletons] = useState(false);

  const { execute: fetchData, isLoading: asyncLoading, data: asyncData } = useAsyncLoading(
    async () => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      return 'Data loaded successfully!';
    },
    {
      showGlobalLoading: false,
    }
  );

  const handleGlobalLoading = () => {
    showPageLoading('Loading...');
    setTimeout(() => {
      hidePageLoading();
    }, 2000);
  };

  const handleSkeletonDemo = () => {
    setShowSkeletons(true);
    setTimeout(() => {
      setShowSkeletons(false);
    }, 3000);
  };

  return (
    <div className="p-8 space-y-8 max-w-4xl mx-auto">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Loading System Demo</h1>
        <p className="text-slate-300 mb-8">
          Test all the loading components and animations in our portfolio
        </p>
      </div>

      {/* Global Loading Test */}
      <div className="bg-slate-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Simple Loading Overlay</h2>
        <p className="text-slate-400 mb-4">
          Test the clean, simple loading overlay that matches your app's design
        </p>
        <button
          onClick={handleGlobalLoading}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors"
        >
          Test Loading (2s)
        </button>
      </div>

      {/* Async Loading Test */}
      <div className="bg-slate-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Async Operation Loading</h2>
        <div className="space-y-4">
          <button
            onClick={fetchData}
            disabled={asyncLoading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-2 rounded-lg transition-colors"
          >
            {asyncLoading ? 'Loading...' : 'Fetch Data'}
          </button>
          {asyncData && (
            <p className="text-green-400 font-medium">{asyncData}</p>
          )}
        </div>
      </div>

      {/* Skeleton Loading Test */}
      <div className="bg-slate-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Skeleton Loading</h2>
        <button
          onClick={handleSkeletonDemo}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors mb-6"
        >
          Test Skeletons (3s)
        </button>
        
        {showSkeletons ? (
          <div className="space-y-6">
            <SkeletonCard className="bg-slate-700 rounded-lg" />
            <div className="space-y-3">
              <Skeleton variant="text" lines={3} />
              <div className="flex space-x-4">
                <Skeleton variant="circular" width={60} height={60} />
                <div className="flex-1 space-y-2">
                  <Skeleton width="70%" height={20} />
                  <Skeleton width="50%" height={16} />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-slate-700 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">JD</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold">John Doe</h3>
                  <p className="text-slate-400 text-sm">Software Engineer</p>
                </div>
              </div>
              <p className="text-slate-300">
                This is sample content that shows when skeleton loading is not active. 
                Click the button above to see the skeleton animation in action.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Animation Examples */}
      <div className="bg-slate-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Loading Animations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h3 className="text-slate-300 font-medium">Spinning Ring (Reverse)</h3>
            <div className="w-12 h-12 border-4 border-slate-600 border-t-green-500 rounded-full animate-spin-reverse"></div>
          </div>
          
          <div className="space-y-3">
            <h3 className="text-slate-300 font-medium">Pulse Width</h3>
            <div className="w-full h-2 bg-slate-600 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 animate-pulse-width"></div>
            </div>
          </div>
          
          <div className="space-y-3">
            <h3 className="text-slate-300 font-medium">Floating Particles</h3>
            <div className="relative h-20">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-float absolute top-0 left-4"></div>
              <div className="w-1 h-1 bg-blue-500 rounded-full animate-float absolute top-0 left-12" style={{ animationDelay: '0.5s' }}></div>
              <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-float absolute top-0 left-20" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
          
          <div className="space-y-3">
            <h3 className="text-slate-300 font-medium">Shimmer Effect</h3>
            <div className="w-full h-8 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 bg-size-200 animate-shimmer rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
