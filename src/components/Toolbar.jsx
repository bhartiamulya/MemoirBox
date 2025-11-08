import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Music, Palette, Settings, Volume2, VolumeX } from 'lucide-react';
import { backgrounds } from '../utils/stickers';
import { soundManager } from '../utils/sounds';
import { saveMedia } from '../utils/storage';

const Toolbar = ({ onClose, currentPage, onUpdatePage }) => {
  const [soundEnabled, setSoundEnabled] = useState(true);

  const handleBackgroundChange = (color) => {
    onUpdatePage({ background: color });
    soundManager.playClick();
  };

  const handleMusicUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const key = `music-${Date.now()}`;
      const dataUrl = await saveMedia(key, file);
      onUpdatePage({ music: dataUrl });
      soundManager.playClick();
    }
  };

  const handleRemoveMusic = () => {
    onUpdatePage({ music: null });
    soundManager.playClick();
  };

  const toggleSound = () => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    soundManager.setEnabled(newState);
    soundManager.playClick();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="fixed top-24 right-8 w-80 bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            <h3 className="font-semibold">Page Settings</h3>
          </div>
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6 max-h-96 overflow-y-auto">
        {/* Background Color */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Palette className="w-4 h-4 text-purple-600" />
            <label className="text-sm font-semibold text-gray-700">
              Background Color
            </label>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {backgrounds.map((bg) => (
              <motion.button
                key={bg.id}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleBackgroundChange(bg.color)}
                className={`aspect-square rounded-lg shadow-md hover:shadow-lg transition-all border-2 ${
                  currentPage?.background === bg.color
                    ? 'border-purple-500 ring-2 ring-purple-300'
                    : 'border-gray-200'
                }`}
                style={{ backgroundColor: bg.color }}
                title={bg.name}
              />
            ))}
          </div>
        </div>

        {/* Page Music */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Music className="w-4 h-4 text-purple-600" />
            <label className="text-sm font-semibold text-gray-700">
              Page Music
            </label>
          </div>
          
          {currentPage?.music ? (
            <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-purple-800 font-medium">
                  🎵 Music attached
                </span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleRemoveMusic}
                  className="text-xs text-red-600 hover:text-red-700 font-medium"
                >
                  Remove
                </motion.button>
              </div>
              <p className="text-xs text-purple-600">
                Music will play when this page is opened
              </p>
            </div>
          ) : (
            <label className="block">
              <input
                type="file"
                accept="audio/*"
                onChange={handleMusicUpload}
                className="hidden"
              />
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="border-2 border-dashed border-purple-300 rounded-lg p-4 text-center cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-colors"
              >
                <Music className="w-8 h-8 mx-auto mb-2 text-purple-400" />
                <p className="text-sm text-gray-600">Click to add music</p>
                <p className="text-xs text-gray-500 mt-1">MP3, WAV, or OGG</p>
              </motion.div>
            </label>
          )}
        </div>

        {/* Sound Effects */}
        <div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-purple-600" />
              ) : (
                <VolumeX className="w-4 h-4 text-gray-400" />
              )}
              <label className="text-sm font-semibold text-gray-700">
                Sound Effects
              </label>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={toggleSound}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                soundEnabled ? 'bg-purple-500' : 'bg-gray-300'
              }`}
            >
              <motion.div
                animate={{ x: soundEnabled ? 24 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md"
              />
            </motion.button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Enable page turn and interaction sounds
          </p>
        </div>

        {/* Tips */}
        <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
          <p className="text-xs font-semibold text-amber-800 mb-1">💡 Tips:</p>
          <ul className="text-xs text-amber-700 space-y-1">
            <li>• Drag items to reposition them</li>
            <li>• Hover over items to rotate or delete</li>
            <li>• Use the sticker box for decorations</li>
            <li>• Add music to make pages come alive</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default Toolbar;
