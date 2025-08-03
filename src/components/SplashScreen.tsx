import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTerminal, FiCpu, FiDatabase, FiWifi, FiShield, FiZap } from 'react-icons/fi';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps): JSX.Element | null => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [showMainContent, setShowMainContent] = useState(false);
  const [shouldShow, setShouldShow] = useState(false);

  const steps = [
    { message: 'Initializing Digital Universe Core...', icon: <FiCpu className="text-blue-400" /> },
    { message: 'Establishing Neural Network Connections...', icon: <FiWifi className="text-green-400" /> },
    { message: 'Loading Project Database...', icon: <FiDatabase className="text-purple-400" /> },
    { message: 'Activating Security Protocols...', icon: <FiShield className="text-orange-400" /> },
    { message: 'Booting Terminal Interface...', icon: <FiTerminal className="text-cyan-400" /> },
    { message: 'Digital Universe Ready...', icon: <FiZap className="text-yellow-400" /> }
  ];

  // Check if splash screen should be shown (session-based)
  useEffect(() => {
    const hasSeenSplash = sessionStorage.getItem('splashScreenShown');
    if (!hasSeenSplash) {
      setShouldShow(true);
      // Mark as shown for this session
      sessionStorage.setItem('splashScreenShown', 'true');
    } else {
      // Skip splash screen if already shown in this session
      onComplete();
    }
  }, [onComplete]);

  useEffect(() => {
    if (!shouldShow) return;

    const totalTime = 5000; // 5 seconds total
    const interval = 50; // Update every 50ms
    const increment = (interval / totalTime) * 100; // Progress increment per update

    let currentProgress = 0;
    const timer = setInterval(() => {
      currentProgress += increment;
      
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(timer);
        
        // Show welcome screen
        setTimeout(() => {
          setShowMainContent(true);
          setTimeout(() => {
            onComplete();
          }, 2000);
        }, 500);
      }

      setProgress(currentProgress);
      
      // Calculate current step
      const stepIndex = Math.floor((currentProgress / 100) * steps.length);
      setCurrentStep(Math.min(stepIndex, steps.length - 1));
    }, interval);

    return () => clearInterval(timer);
  }, [steps.length, onComplete, shouldShow]);

  // Don't render anything if splash screen shouldn't be shown
  if (!shouldShow) {
    return null;
  }

  return (
    <AnimatePresence>
      {!showMainContent ? (
        <motion.div
          className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center z-50"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-full max-w-2xl mx-6">
            {/* Header */}
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="text-6xl md:text-8xl mb-4"
                animate={{ 
                  textShadow: [
                    "0 0 20px rgba(139, 92, 246, 0.5)",
                    "0 0 40px rgba(139, 92, 246, 0.8)",
                    "0 0 20px rgba(139, 92, 246, 0.5)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🚀
              </motion.div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-display">
                Digital Universe
              </h1>
              <p className="text-slate-300 text-lg md:text-xl">
                Loading David's Portfolio System...
              </p>
            </motion.div>

            {/* Terminal Window */}
            <motion.div
              className="bg-slate-900/80 backdrop-blur-sm rounded-lg border border-slate-600 p-6 font-mono"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {/* Terminal Header */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-1">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="text-slate-400 text-sm">Digital Universe Terminal</span>
              </div>

              {/* Loading Steps */}
              <div className="space-y-3 mb-6">
                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    className={`flex items-center gap-3 text-sm ${
                      index < currentStep ? 'text-green-400' :
                      index === currentStep ? 'text-cyan-400' : 'text-slate-500'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ 
                      opacity: index <= currentStep ? 1 : 0.3,
                      x: 0
                    }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <div className="w-5 h-5 flex items-center justify-center">
                      {step.icon}
                    </div>
                    <span className="flex-1">{step.message}</span>
                    {index < currentStep && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-green-400"
                      >
                        ✓
                      </motion.span>
                    )}
                    {index === currentStep && (
                      <motion.div
                        className="w-2 h-4 bg-cyan-400"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-slate-400 mb-2">
                  <span>System Load</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-purple-500 to-cyan-500 h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
              </div>

              {/* Status Line */}
              <div className="text-xs text-slate-400">
                <span className="text-green-400">$</span> System Status: 
                <span className="text-cyan-400 ml-1">
                  {progress < 100 ? 'Loading...' : 'Ready'}
                </span>
              </div>
            </motion.div>

            {/* Floating Particles */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-purple-400 rounded-full"
                animate={{
                  x: [0, Math.cos(i * 30 * Math.PI / 180) * 100],
                  y: [0, Math.sin(i * 30 * Math.PI / 180) * 100],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut",
                }}
                style={{
                  left: '50%',
                  top: '50%',
                }}
              />
            ))}
          </div>
        </motion.div>
      ) : (
        <motion.div
          className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center z-50"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="text-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="text-8xl mb-6"
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                scale: { duration: 1, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              ✨
            </motion.div>
            <h2 className="text-3xl font-bold text-white mb-4 font-display">
              Welcome to the Digital Universe
            </h2>
            <p className="text-slate-300">
              System initialized successfully
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen; 