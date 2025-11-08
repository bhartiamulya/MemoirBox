import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Menu, Download } from 'lucide-react';
import Page from './Page';
import StickerBox from './StickerBox';
import Toolbar from './Toolbar';
import { loadPages, savePages, exportScrapbook } from '../utils/storage';
import { soundManager } from '../utils/sounds';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

const Scrapbook = () => {
  const [pages, setPages] = useState([]);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [isStickerBoxOpen, setIsStickerBoxOpen] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState('right');
  const [showToolbar, setShowToolbar] = useState(false);

  useEffect(() => {
    loadScrapbookData();
  }, []);

  const loadScrapbookData = async () => {
    const loadedPages = await loadPages();
    setPages(loadedPages);
  };

  const handlePageChange = (direction) => {
    if (isFlipping) return;

    const newIndex = direction === 'next' 
      ? Math.min(currentPageIndex + 1, pages.length - 1)
      : Math.max(currentPageIndex - 1, 0);

    if (newIndex !== currentPageIndex) {
      setIsFlipping(true);
      setFlipDirection(direction === 'next' ? 'right' : 'left');
      soundManager.playPageTurn();
      
      setTimeout(() => {
        setCurrentPageIndex(newIndex);
        setIsFlipping(false);
      }, 600);
    }
  };

  const handleUpdatePage = async (pageIndex, updatedData) => {
    const newPages = [...pages];
    newPages[pageIndex] = { ...newPages[pageIndex], ...updatedData };
    setPages(newPages);
    await savePages(newPages);
  };

  const handleAddItem = (item) => {
    const currentPage = pages[currentPageIndex];
    const newItem = {
      ...item,
      position: { x: 100, y: 100 },
      size: { width: 100, height: 100 },
      rotation: 0,
    };

    handleUpdatePage(currentPageIndex, {
      items: [...currentPage.items, newItem]
    });
  };

  const handleUpdateItem = (itemId, updates) => {
    const currentPage = pages[currentPageIndex];
    const updatedItems = currentPage.items.map(item =>
      item.id === itemId ? { ...item, ...updates } : item
    );

    handleUpdatePage(currentPageIndex, { items: updatedItems });
  };

  const handleDeleteItem = (itemId) => {
    const currentPage = pages[currentPageIndex];
    const updatedItems = currentPage.items.filter(item => item.id !== itemId);
    handleUpdatePage(currentPageIndex, { items: updatedItems });
  };

  const handleExport = async () => {
    const data = await exportScrapbook();
    const zip = new JSZip();
    
    zip.file('scrapbook.json', JSON.stringify(data, null, 2));
    
    const blob = await zip.generateAsync({ type: 'blob' });
    saveAs(blob, `MemoirBox-${new Date().toISOString().split('T')[0]}.zip`);
  };

  const currentPage = pages[currentPageIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full bg-gradient-to-br from-amber-50 via-orange-50 to-pink-50 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 bg-paper-texture opacity-30 pointer-events-none" />

      {/* Top Toolbar */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="absolute top-0 left-0 right-0 z-30 bg-white/80 backdrop-blur-sm shadow-md"
      >
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-handwritten text-amber-900">MemoirBox</h1>
            <span className="text-sm text-amber-700">
              Page {currentPageIndex + 1} of {pages.length}
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowToolbar(!showToolbar)}
              className="p-2 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExport}
              className="p-2 rounded-lg bg-green-100 hover:bg-green-200 text-green-800 transition-colors"
            >
              <Download className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Main Scrapbook Area */}
      <div className="w-full h-full flex items-center justify-center pt-20 pb-8">
        <div className="relative flex items-center gap-8">
          {/* Previous Button */}
          <motion.button
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handlePageChange('prev')}
            disabled={currentPageIndex === 0 || isFlipping}
            className={`p-4 rounded-full bg-white shadow-lg transition-all ${
              currentPageIndex === 0 || isFlipping
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-amber-50 hover:shadow-xl'
            }`}
          >
            <ChevronLeft className="w-8 h-8 text-amber-800" />
          </motion.button>

          {/* Page Container */}
          <div className="relative" style={{ width: '800px', height: '600px' }}>
            <AnimatePresence mode="wait">
              {currentPage && (
                <Page
                  key={currentPage.id}
                  page={currentPage}
                  pageIndex={currentPageIndex}
                  onUpdatePage={handleUpdatePage}
                  onUpdateItem={handleUpdateItem}
                  onDeleteItem={handleDeleteItem}
                  isFlipping={isFlipping}
                  flipDirection={flipDirection}
                />
              )}
            </AnimatePresence>
          </div>

          {/* Next Button */}
          <motion.button
            whileHover={{ scale: 1.1, x: 5 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handlePageChange('next')}
            disabled={currentPageIndex === pages.length - 1 || isFlipping}
            className={`p-4 rounded-full bg-white shadow-lg transition-all ${
              currentPageIndex === pages.length - 1 || isFlipping
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-amber-50 hover:shadow-xl'
            }`}
          >
            <ChevronRight className="w-8 h-8 text-amber-800" />
          </motion.button>
        </div>
      </div>

      {/* Sticker Box Toggle */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setIsStickerBoxOpen(!isStickerBoxOpen);
          soundManager.playClick();
        }}
        className="fixed right-8 top-1/2 -translate-y-1/2 z-40 p-4 rounded-l-2xl bg-gradient-to-r from-pink-400 to-purple-400 text-white shadow-xl hover:from-pink-500 hover:to-purple-500 transition-all"
      >
        <span className="text-2xl">🎨</span>
      </motion.button>

      {/* Sticker Box */}
      <StickerBox
        isOpen={isStickerBoxOpen}
        onClose={() => setIsStickerBoxOpen(false)}
        onAddItem={handleAddItem}
      />

      {/* Toolbar */}
      <AnimatePresence>
        {showToolbar && (
          <Toolbar
            onClose={() => setShowToolbar(false)}
            currentPage={currentPage}
            onUpdatePage={(data) => handleUpdatePage(currentPageIndex, data)}
          />
        )}
      </AnimatePresence>

      {/* Floating decorations */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-32 left-20 text-4xl opacity-40 pointer-events-none"
      >
        🦋
      </motion.div>
      
      <motion.div
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-32 right-20 text-4xl opacity-40 pointer-events-none"
      >
        🌸
      </motion.div>
    </motion.div>
  );
};

export default Scrapbook;
