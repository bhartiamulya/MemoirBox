import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Unlock } from 'lucide-react';
import { setPIN, verifyPIN } from '../utils/storage';
import { soundManager } from '../utils/sounds';

const LockScreen = ({ onUnlock, isFirstTime }) => {
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [step, setStep] = useState(isFirstTime ? 'create' : 'verify');
  const [error, setError] = useState('');
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handlePinInput = (digit) => {
    soundManager.playClick();
    if (step === 'create') {
      if (pin.length < 4) {
        setPin(pin + digit);
      }
    } else if (step === 'confirm') {
      if (confirmPin.length < 4) {
        setConfirmPin(confirmPin + digit);
      }
    } else if (step === 'verify') {
      if (pin.length < 4) {
        setPin(pin + digit);
      }
    }
    setError('');
  };

  const handleDelete = () => {
    soundManager.playClick();
    if (step === 'create' || step === 'verify') {
      setPin(pin.slice(0, -1));
    } else if (step === 'confirm') {
      setConfirmPin(confirmPin.slice(0, -1));
    }
    setError('');
  };

  const handleSubmit = async () => {
    if (step === 'create') {
      if (pin.length === 4) {
        setStep('confirm');
        setError('');
      }
    } else if (step === 'confirm') {
      if (confirmPin.length === 4) {
        if (pin === confirmPin) {
          await setPIN(pin);
          setIsUnlocking(true);
          soundManager.playUnlock();
          setTimeout(() => {
            onUnlock();
          }, 800);
        } else {
          setError('PINs do not match. Try again.');
          setPin('');
          setConfirmPin('');
          setStep('create');
        }
      }
    } else if (step === 'verify') {
      if (pin.length === 4) {
        const isValid = await verifyPIN(pin);
        if (isValid) {
          setIsUnlocking(true);
          soundManager.playUnlock();
          setTimeout(() => {
            onUnlock();
          }, 800);
        } else {
          setError('Incorrect PIN. Try again.');
          setPin('');
        }
      }
    }
  };

  const currentPin = step === 'confirm' ? confirmPin : pin;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-100 via-orange-50 to-pink-50"
    >
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="relative"
      >
        {/* Lock Icon */}
        <motion.div
          animate={isUnlocking ? { scale: [1, 1.2, 0], rotate: [0, 10, 0] } : {}}
          className="flex justify-center mb-8"
        >
          {isUnlocking ? (
            <Unlock className="w-24 h-24 text-green-600" />
          ) : (
            <Lock className="w-24 h-24 text-amber-700" />
          )}
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-handwritten text-amber-900 mb-2">
            MemoirBox
          </h1>
          <p className="text-lg text-amber-700 font-shadows">
            {step === 'create' && 'Create your 4-digit PIN'}
            {step === 'confirm' && 'Confirm your PIN'}
            {step === 'verify' && 'Enter your PIN to unlock'}
          </p>
        </motion.div>

        {/* PIN Display */}
        <div className="flex justify-center gap-4 mb-6">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className={`w-16 h-16 rounded-full flex items-center justify-center border-4 ${
                i < currentPin.length
                  ? 'bg-amber-600 border-amber-700'
                  : 'bg-white border-amber-300'
              }`}
            >
              {i < currentPin.length && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-4 h-4 bg-white rounded-full"
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Error Message */}
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-600 text-center mb-4 font-medium"
          >
            {error}
          </motion.p>
        )}

        {/* Number Pad */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-3 gap-4 mb-4"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <motion.button
              key={num}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handlePinInput(num.toString())}
              className="w-16 h-16 rounded-full bg-white border-2 border-amber-300 text-2xl font-bold text-amber-900 hover:bg-amber-50 hover:border-amber-500 transition-colors shadow-md"
            >
              {num}
            </motion.button>
          ))}
        </motion.div>

        {/* Bottom Row */}
        <div className="grid grid-cols-3 gap-4">
          <div></div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handlePinInput('0')}
            className="w-16 h-16 rounded-full bg-white border-2 border-amber-300 text-2xl font-bold text-amber-900 hover:bg-amber-50 hover:border-amber-500 transition-colors shadow-md"
          >
            0
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDelete}
            className="w-16 h-16 rounded-full bg-red-100 border-2 border-red-300 text-xl font-bold text-red-700 hover:bg-red-200 hover:border-red-500 transition-colors shadow-md"
          >
            ←
          </motion.button>
        </div>

        {/* Submit Button */}
        {currentPin.length === 4 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            className="w-full mt-6 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-bold text-lg shadow-lg hover:from-amber-600 hover:to-orange-600 transition-all"
          >
            {step === 'verify' ? 'Unlock' : 'Continue'}
          </motion.button>
        )}

        {/* Decorative Elements */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-10 -right-10 text-6xl opacity-20"
        >
          ✨
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-10 -left-10 text-6xl opacity-20"
        >
          🌸
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default LockScreen;
