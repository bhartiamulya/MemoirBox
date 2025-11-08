import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import DraggableItem from './DraggableItem';
import { Howl } from 'howler';

const Page = ({ 
  page, 
  pageIndex, 
  onUpdatePage, 
  onUpdateItem, 
  onDeleteItem,
  isFlipping,
  flipDirection 
}) => {
  const [currentMusic, setCurrentMusic] = useState(null);
  const pageRef = useRef(null);

  useEffect(() => {
    if (page.music && !isFlipping) {
      const sound = new Howl({
        src: [page.music],
        volume: 0.3,
        loop: true,
        onload: () => {
          sound.fade(0, 0.3, 1000);
          sound.play();
        }
      });
      setCurrentMusic(sound);

      return () => {
        if (sound) {
          sound.fade(0.3, 0, 500);
          setTimeout(() => sound.stop(), 500);
        }
      };
    }
  }, [page.music, pageIndex]);

  const handleDrop = (e) => {
    e.preventDefault();
    const data = e.dataTransfer.getData('text/plain');
    
    try {
      const item = JSON.parse(data);
      const rect = pageRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      onUpdatePage(pageIndex, {
        items: [...page.items, { ...item, position: { x, y } }]
      });
    } catch (err) {
      console.error('Drop error:', err);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const flipVariants = {
    initial: (direction) => ({
      rotateY: direction === 'right' ? 0 : 0,
      opacity: 1,
    }),
    animate: {
      rotateY: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      rotateY: direction === 'right' ? -180 : 180,
      opacity: 0,
      transition: { duration: 0.6, ease: 'easeInOut' }
    })
  };

  if (page.type === 'cover') {
    return (
      <motion.div
        ref={pageRef}
        custom={flipDirection}
        variants={flipVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="absolute inset-0 rounded-2xl shadow-2xl overflow-hidden page-shadow"
        style={{ 
          backgroundColor: page.background,
          transformStyle: 'preserve-3d',
          backfaceVisibility: 'hidden'
        }}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        {/* Paper texture overlay */}
        <div className="absolute inset-0 bg-paper-texture opacity-20 pointer-events-none" />
        
        {/* Cover content */}
        <div className="relative w-full h-full flex flex-col items-center justify-center p-12">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-center"
          >
            <div className="text-8xl mb-8">📖</div>
            <h1 className="text-6xl font-handwritten text-amber-900 mb-4 drop-shadow-lg">
              {page.title || 'My MemoirBox'}
            </h1>
            <p className="text-2xl font-shadows text-amber-700">
              {page.subtitle || 'A Collection of Memories'}
            </p>
          </motion.div>

          {/* Decorative elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-12 right-12 text-5xl opacity-30"
          >
            ✨
          </motion.div>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute bottom-12 left-12 text-5xl opacity-30"
          >
            🌸
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/4 left-1/4 text-4xl opacity-20"
          >
            🦋
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-1/4 right-1/4 text-4xl opacity-20"
          >
            💕
          </motion.div>
        </div>

        {/* Draggable items */}
        {page.items.map((item) => (
          <DraggableItem
            key={item.id}
            item={item}
            onUpdate={(updates) => onUpdateItem(item.id, updates)}
            onDelete={() => onDeleteItem(item.id)}
          />
        ))}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={pageRef}
      custom={flipDirection}
      variants={flipVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="absolute inset-0 rounded-2xl shadow-2xl overflow-hidden page-shadow"
      style={{ 
        backgroundColor: page.background,
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden'
      }}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      {/* Paper texture overlay */}
      <div className="absolute inset-0 bg-paper-texture opacity-20 pointer-events-none paper-grain" />
      
      {/* Binding holes effect */}
      <div className="absolute left-8 top-0 bottom-0 flex flex-col justify-evenly">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="w-3 h-3 rounded-full bg-gray-400 shadow-inner"
          />
        ))}
      </div>

      {/* Music indicator */}
      {page.music && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute top-4 right-4 flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-2 rounded-full shadow-md"
        >
          <span className="text-sm text-amber-800">🎵</span>
          <span className="text-xs text-amber-700 font-medium">Playing</span>
        </motion.div>
      )}

      {/* Draggable items */}
      <div className="relative w-full h-full">
        {page.items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <DraggableItem
              item={item}
              onUpdate={(updates) => onUpdateItem(item.id, updates)}
              onDelete={() => onDeleteItem(item.id)}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Page;
