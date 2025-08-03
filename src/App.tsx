import './App.css';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from "./components/Layout";
import NavigationOrb from "./components/NavigationOrb";
import CommandCenter from './pages/CommandCenter';
import DevelopmentZone from './pages/DevelopmentZone';
import DesignZone from './pages/DesignZone';
import GameDevZone from './pages/GameDevZone';
import SplashScreen from './components/SplashScreen';

export type Zone = 'command' | 'development' | 'design' | 'gamedev';

function App(): JSX.Element {
  const [currentZone, setCurrentZone] = useState<Zone>('command');
  const [isLoading, setIsLoading] = useState(true);

  const zones = {
    command: CommandCenter,
    development: DevelopmentZone,
    design: DesignZone,
    gamedev: GameDevZone,
  };

  const CurrentZoneComponent = zones[currentZone];

  const handleSplashComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <SplashScreen onComplete={handleSplashComplete} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isLoading && (
          <Layout>
            <motion.div
              className="relative h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 font-sans"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Navigation Orb */}
              <NavigationOrb
                currentZone={currentZone}
                onZoneChange={setCurrentZone}
              />

              {/* Zone Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentZone}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <CurrentZoneComponent />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </Layout>
        )}
      </AnimatePresence>
    </>
  );
}

export default App; 