import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Image, Type, Music, Palette } from 'lucide-react';
import { stickerCategories, frames, washiTapes, backgrounds, generateItemId } from '../utils/stickers';
import { soundManager } from '../utils/sounds';
import { saveMedia } from '../utils/storage';

const StickerBox = ({ isOpen, onClose, onAddItem }) => {
  const [activeTab, setActiveTab] = useState('stickers');
  const [activeStickerCategory, setActiveStickerCategory] = useState('hearts');

  const handleStickerClick = (sticker) => {
    soundManager.playClick();
    onAddItem({
      id: generateItemId(),
      type: 'sticker',
      emoji: sticker.emoji,
      name: sticker.name,
    });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const key = `image-${Date.now()}`;
      const dataUrl = await saveMedia(key, file);
      
      onAddItem({
        id: generateItemId(),
        type: 'image',
        src: dataUrl,
        frame: null,
      });
      soundManager.playClick();
    }
  };

  const handleVideoUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const key = `video-${Date.now()}`;
      const dataUrl = await saveMedia(key, file);
      
      onAddItem({
        id: generateItemId(),
        type: 'video',
        src: dataUrl,
      });
      soundManager.playClick();
    }
  };

  const handleAddText = () => {
    soundManager.playClick();
    onAddItem({
      id: generateItemId(),
      type: 'text',
      content: 'Double click to edit',
      fontSize: 24,
      color: '#78350f',
    });
  };

  const handleAddWashi = (washi) => {
    soundManager.playClick();
    onAddItem({
      id: generateItemId(),
      type: 'washi',
      pattern: washi.pattern,
      color: washi.color,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          />

          {/* Sticker Box Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 w-96 bg-white shadow-2xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-pink-400 to-purple-400 text-white p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-handwritten">Sticker Box</h2>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-white/20 transition-colors"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              {/* Tabs */}
              <div className="flex gap-2">
                {[
                  { id: 'stickers', icon: '🎨', label: 'Stickers' },
                  { id: 'media', icon: '📷', label: 'Media' },
                  { id: 'text', icon: '✏️', label: 'Text' },
                  { id: 'decor', icon: '🎀', label: 'Decor' },
                ].map((tab) => (
                  <motion.button
                    key={tab.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setActiveTab(tab.id);
                      soundManager.playClick();
                    }}
                    className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-white text-purple-600'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    <span className="mr-1">{tab.icon}</span>
                    {tab.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'stickers' && (
                <div>
                  {/* Category selector */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {Object.keys(stickerCategories).map((category) => (
                      <motion.button
                        key={category}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setActiveStickerCategory(category);
                          soundManager.playClick();
                        }}
                        className={`px-3 py-1 rounded-full text-sm font-medium capitalize transition-colors ${
                          activeStickerCategory === category
                            ? 'bg-purple-500 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {category}
                      </motion.button>
                    ))}
                  </div>

                  {/* Stickers grid */}
                  <div className="grid grid-cols-4 gap-3">
                    {stickerCategories[activeStickerCategory].map((sticker) => (
                      <motion.button
                        key={sticker.id}
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleStickerClick(sticker)}
                        className="aspect-square bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl flex items-center justify-center text-4xl hover:shadow-lg transition-shadow"
                        title={sticker.name}
                      >
                        {sticker.emoji}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'media' && (
                <div className="space-y-4">
                  {/* Image upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Add Photo
                    </label>
                    <label className="block">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="border-2 border-dashed border-purple-300 rounded-xl p-8 text-center cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-colors"
                      >
                        <Image className="w-12 h-12 mx-auto mb-2 text-purple-400" />
                        <p className="text-sm text-gray-600">Click to upload image</p>
                      </motion.div>
                    </label>
                  </div>

                  {/* Video upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Add Video
                    </label>
                    <label className="block">
                      <input
                        type="file"
                        accept="video/*"
                        onChange={handleVideoUpload}
                        className="hidden"
                      />
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="border-2 border-dashed border-pink-300 rounded-xl p-8 text-center cursor-pointer hover:border-pink-500 hover:bg-pink-50 transition-colors"
                      >
                        <span className="text-5xl block mb-2">🎥</span>
                        <p className="text-sm text-gray-600">Click to upload video</p>
                      </motion.div>
                    </label>
                  </div>

                  {/* Frames */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Photo Frames
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {frames.map((frame) => (
                        <motion.div
                          key={frame.id}
                          whileHover={{ scale: 1.05 }}
                          className="aspect-square border-4 rounded-lg cursor-pointer"
                          style={{
                            borderStyle: frame.style === 'dashed' ? 'dashed' : 
                                        frame.style === 'double' ? 'double' : 'solid',
                          }}
                          title={frame.name}
                        >
                          <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 rounded" />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'text' && (
                <div className="space-y-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAddText}
                    className="w-full bg-gradient-to-r from-amber-400 to-orange-400 text-white py-4 rounded-xl font-handwritten text-xl shadow-lg hover:from-amber-500 hover:to-orange-500 transition-all"
                  >
                    <Type className="w-6 h-6 inline-block mr-2" />
                    Add Text Box
                  </motion.button>

                  <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
                    <p className="text-sm text-amber-800 font-medium mb-2">💡 Tip:</p>
                    <p className="text-sm text-amber-700">
                      Click on the text box after adding it to edit the content. You can drag, rotate, and resize it!
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'decor' && (
                <div className="space-y-6">
                  {/* Washi Tapes */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Washi Tapes
                    </label>
                    <div className="space-y-2">
                      {washiTapes.map((washi) => (
                        <motion.button
                          key={washi.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleAddWashi(washi)}
                          className="w-full h-12 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                          style={{
                            backgroundColor: washi.color,
                            backgroundImage: washi.pattern === 'dots' 
                              ? 'radial-gradient(circle, rgba(255,255,255,0.5) 2px, transparent 2px)'
                              : washi.pattern === 'stripes'
                              ? 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.3) 10px, rgba(255,255,255,0.3) 20px)'
                              : 'radial-gradient(circle, rgba(255,255,255,0.4) 2px, transparent 2px)',
                            backgroundSize: '20px 20px',
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Background Colors */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Background Colors
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {backgrounds.map((bg) => (
                        <motion.button
                          key={bg.id}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="aspect-square rounded-xl shadow-md hover:shadow-lg transition-shadow border-2 border-gray-200"
                          style={{ backgroundColor: bg.color }}
                          title={bg.name}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default StickerBox;
