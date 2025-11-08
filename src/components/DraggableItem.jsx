import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Draggable from 'react-draggable';
import { X, RotateCw, RotateCcw } from 'lucide-react';
import { soundManager } from '../utils/sounds';

const DraggableItem = ({ item, onUpdate, onDelete }) => {
  const [isSelected, setIsSelected] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [position, setPosition] = useState(item.position || { x: 0, y: 0 });
  const [isResizing, setIsResizing] = useState(false);
  const [size, setSize] = useState(item.size || { width: 200, height: 200 });
  const [rotation, setRotation] = useState(item.rotation || 0);
  const [isEditingText, setIsEditingText] = useState(false);
  const [textContent, setTextContent] = useState(item.content || 'Double click to edit');
  const nodeRef = useRef(null);
  const resizeStartRef = useRef({ x: 0, y: 0, width: 0, height: 0 });
  const textInputRef = useRef(null);

  useEffect(() => {
    if (item.rotation !== undefined && item.rotation !== rotation) {
      setRotation(item.rotation);
    }
  }, [item.rotation]);

  const handleDrag = (e, data) => {
    setIsDragging(true);
    setShowControls(false);
    setPosition({ x: data.x, y: data.y });
  };

  const handleDragStop = (e, data) => {
    setIsDragging(false);
    soundManager.playDrop();
    onUpdate({
      position: { x: data.x, y: data.y }
    });
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (!isDragging) {
      const newState = !showControls;
      setIsSelected(newState);
      setShowControls(newState);
    }
  };

  const handleRotateRight = (e) => {
    e.stopPropagation();
    e.preventDefault();
    const newRotation = (rotation + 15) % 360;
    console.log('Rotating right from', rotation, 'to', newRotation);
    setRotation(newRotation);
    onUpdate({ rotation: newRotation });
    soundManager.playClick();
  };

  const handleRotateLeft = (e) => {
    e.stopPropagation();
    e.preventDefault();
    const newRotation = (rotation - 15 + 360) % 360;
    console.log('Rotating left from', rotation, 'to', newRotation);
    setRotation(newRotation);
    onUpdate({ rotation: newRotation });
    soundManager.playClick();
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    soundManager.playClick();
    onDelete();
  };

  const handleTextDoubleClick = (e) => {
    e.stopPropagation();
    if (item.type === 'text') {
      setIsEditingText(true);
      setShowControls(false);
      setTimeout(() => {
        if (textInputRef.current) {
          textInputRef.current.focus();
          textInputRef.current.select();
        }
      }, 0);
    }
  };

  const handleTextChange = (e) => {
    setTextContent(e.target.value);
  };

  const handleTextBlur = () => {
    setIsEditingText(false);
    onUpdate({ content: textContent });
  };

  const handleTextKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      setIsEditingText(false);
      onUpdate({ content: textContent });
    } else if (e.key === 'Escape') {
      setIsEditingText(false);
      setTextContent(item.content);
    }
  };

  const handleResizeStart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsResizing(true);
    setShowControls(false);
    resizeStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      width: size.width,
      height: size.height
    };
    
    document.addEventListener('mousemove', handleResizeMove);
    document.addEventListener('mouseup', handleResizeEnd);
  };

  const handleResizeMove = (e) => {
    if (!isResizing && !resizeStartRef.current.width) return;
    
    const deltaX = e.clientX - resizeStartRef.current.x;
    const deltaY = e.clientY - resizeStartRef.current.y;
    
    const newWidth = Math.max(50, resizeStartRef.current.width + deltaX);
    const newHeight = Math.max(50, resizeStartRef.current.height + deltaY);
    
    setSize({ width: newWidth, height: newHeight });
  };

  const handleResizeEnd = () => {
    setIsResizing(false);
    document.removeEventListener('mousemove', handleResizeMove);
    document.removeEventListener('mouseup', handleResizeEnd);
    
    onUpdate({ size });
    soundManager.playDrop();
  };

  const renderContent = () => {
    switch (item.type) {
      case 'sticker':
        return (
          <div 
            className="text-6xl select-none"
            style={{ fontSize: item.size?.width || 60 }}
          >
            {item.emoji}
          </div>
        );

      case 'text':
        return (
          <div
            className="font-handwritten text-amber-900 p-2"
            style={{
              fontSize: item.fontSize || 24,
              color: item.color || '#78350f',
              textAlign: item.align || 'left',
              width: item.size?.width || 200,
              minHeight: '40px',
            }}
            onDoubleClick={handleTextDoubleClick}
          >
            {isEditingText ? (
              <textarea
                ref={textInputRef}
                value={textContent}
                onChange={handleTextChange}
                onBlur={handleTextBlur}
                onKeyDown={handleTextKeyDown}
                className="w-full bg-transparent border-2 border-blue-400 rounded p-1 font-handwritten resize-none outline-none"
                style={{
                  fontSize: item.fontSize || 24,
                  color: item.color || '#78350f',
                  textAlign: item.align || 'left',
                  minHeight: '40px',
                }}
                rows={3}
                autoFocus
              />
            ) : (
              <div className="cursor-text select-none whitespace-pre-wrap">
                {textContent || 'Double click to edit'}
              </div>
            )}
          </div>
        );

      case 'image':
        return (
          <div
            className="relative overflow-hidden rounded-lg shadow-lg bg-white"
            style={{
              width: size.width,
              height: size.height,
            }}
          >
            <img
              src={item.src}
              alt="Memory"
              className="w-full h-full object-contain"
              draggable={false}
            />
            {item.frame && (
              <div className={`absolute inset-0 border-8 ${getFrameStyle(item.frame)}`} />
            )}
            
            {/* Resize handle for images */}
            {isSelected && !isDragging && (
              <div
                onMouseDown={handleResizeStart}
                className="absolute bottom-0 right-0 w-6 h-6 bg-blue-500 rounded-tl-lg cursor-nwse-resize hover:bg-blue-600 transition-colors z-50"
                style={{ 
                  boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center text-white text-xs">
                  ⇲
                </div>
              </div>
            )}
          </div>
        );

      case 'video':
        return (
          <div
            className="relative overflow-hidden rounded-lg shadow-lg bg-black"
            style={{
              width: size.width,
              height: size.height,
            }}
          >
            <video
              src={item.src}
              controls
              className="w-full h-full object-contain"
            />
            
            {/* Resize handle for videos */}
            {isSelected && !isDragging && (
              <div
                onMouseDown={handleResizeStart}
                className="absolute bottom-0 right-0 w-6 h-6 bg-blue-500 rounded-tl-lg cursor-nwse-resize hover:bg-blue-600 transition-colors z-50"
                style={{ 
                  boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center text-white text-xs">
                  ⇲
                </div>
              </div>
            )}
          </div>
        );

      case 'washi':
        return (
          <div
            className="opacity-70"
            style={{
              width: item.size?.width || 200,
              height: 30,
              backgroundColor: item.color,
              backgroundImage: getWashiPattern(item.pattern),
              backgroundSize: '20px 20px',
            }}
          />
        );

      default:
        return null;
    }
  };

  const getFrameStyle = (frameType) => {
    const styles = {
      polaroid: 'border-white shadow-xl',
      vintage: 'border-amber-200 shadow-md',
      rounded: 'border-pink-200 rounded-2xl',
      dashed: 'border-dashed border-purple-300',
      double: 'border-double border-blue-300',
    };
    return styles[frameType] || styles.polaroid;
  };

  const getWashiPattern = (pattern) => {
    const patterns = {
      dots: 'radial-gradient(circle, rgba(255,255,255,0.5) 2px, transparent 2px)',
      stripes: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.3) 10px, rgba(255,255,255,0.3) 20px)',
      stars: 'radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)',
      hearts: 'radial-gradient(circle, rgba(255,255,255,0.4) 3px, transparent 3px)',
      flowers: 'radial-gradient(circle, rgba(255,255,255,0.5) 2px, transparent 2px)',
    };
    return patterns[pattern] || patterns.dots;
  };

  return (
    <Draggable
      nodeRef={nodeRef}
      position={position}
      onDrag={handleDrag}
      onStop={handleDragStop}
      disabled={isResizing || isEditingText}
    >
      <div
        ref={nodeRef}
        className={`absolute select-none ${
          isResizing ? 'z-50 cursor-nwse-resize' : 
          isDragging ? 'z-50 cursor-grabbing' : 
          'z-10 cursor-grab'
        }`}
        onClick={handleClick}
        onMouseEnter={() => {
          if (!showControls) {
            setIsSelected(true);
          }
        }}
        onMouseLeave={() => {
          setTimeout(() => {
            if (!showControls) {
              setIsSelected(false);
            }
          }, 100);
        }}
      >
        {/* Rotation wrapper */}
        <motion.div
          style={{
            transform: `rotate(${rotation}deg)`,
          }}
          animate={{ rotate: rotation }}
          transition={{ duration: 0.2 }}
        >
          {/* Item content */}
          <div className="relative">
            {renderContent()}

          {/* Controls overlay */}
          {showControls && !isDragging && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`absolute left-1/2 -translate-x-1/2 flex gap-2 bg-white rounded-full shadow-xl p-2 pointer-events-auto z-[100] ${
                position.y < 60 ? 'top-full mt-2' : '-top-12'
              }`}
              onMouseEnter={() => setShowControls(true)}
              onMouseLeave={() => setShowControls(true)}
            >
              <motion.button
                whileHover={{ scale: 1.1, rotate: -15 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleRotateLeft}
                onMouseDown={(e) => e.stopPropagation()}
                className="p-2 rounded-full hover:bg-blue-100 text-blue-600 transition-colors"
                title="Rotate Left 15°"
              >
                <RotateCcw className="w-5 h-5" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleRotateRight}
                onMouseDown={(e) => e.stopPropagation()}
                className="p-2 rounded-full hover:bg-blue-100 text-blue-600 transition-colors"
                title="Rotate Right 15°"
              >
                <RotateCw className="w-5 h-5" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleDelete}
                onMouseDown={(e) => e.stopPropagation()}
                className="p-2 rounded-full hover:bg-red-100 text-red-600 transition-colors"
                title="Delete"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </motion.div>
          )}

          {/* Selection indicator */}
          {isSelected && !isDragging && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 border-2 border-dashed border-blue-400 rounded-lg pointer-events-none"
            />
          )}
          </div>
        </motion.div>
      </div>
    </Draggable>
  );
};

export default DraggableItem;
