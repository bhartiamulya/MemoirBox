import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LockScreen from './components/LockScreen';
import Scrapbook from './components/Scrapbook';
import { hasPIN } from './utils/storage';

function App() {
  const [isLocked, setIsLocked] = useState(true);
  const [hasExistingPIN, setHasExistingPIN] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkPINStatus();
  }, []);

  const checkPINStatus = async () => {
    const pinExists = await hasPIN();
    setHasExistingPIN(pinExists);
    setIsLoading(false);
  };

  const handleUnlock = () => {
    setIsLocked(false);
  };

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="text-6xl mb-4">📖</div>
          <p className="text-xl font-handwritten text-amber-800">Loading your memories...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-hidden">
      <AnimatePresence mode="wait">
        {isLocked ? (
          <LockScreen 
            key="lock" 
            onUnlock={handleUnlock} 
            isFirstTime={!hasExistingPIN}
          />
        ) : (
          <Scrapbook key="scrapbook" />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
