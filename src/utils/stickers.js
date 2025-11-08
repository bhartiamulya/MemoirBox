export const stickerCategories = {
  hearts: [
    { id: 'heart-1', emoji: '❤️', name: 'Red Heart' },
    { id: 'heart-2', emoji: '💕', name: 'Two Hearts' },
    { id: 'heart-3', emoji: '💖', name: 'Sparkling Heart' },
    { id: 'heart-4', emoji: '💗', name: 'Growing Heart' },
    { id: 'heart-5', emoji: '💓', name: 'Beating Heart' },
    { id: 'heart-6', emoji: '💝', name: 'Heart with Ribbon' },
  ],
  stars: [
    { id: 'star-1', emoji: '⭐', name: 'Star' },
    { id: 'star-2', emoji: '🌟', name: 'Glowing Star' },
    { id: 'star-3', emoji: '✨', name: 'Sparkles' },
    { id: 'star-4', emoji: '💫', name: 'Dizzy' },
    { id: 'star-5', emoji: '⚡', name: 'Lightning' },
  ],
  flowers: [
    { id: 'flower-1', emoji: '🌸', name: 'Cherry Blossom' },
    { id: 'flower-2', emoji: '🌺', name: 'Hibiscus' },
    { id: 'flower-3', emoji: '🌻', name: 'Sunflower' },
    { id: 'flower-4', emoji: '🌹', name: 'Rose' },
    { id: 'flower-5', emoji: '🌷', name: 'Tulip' },
    { id: 'flower-6', emoji: '🌼', name: 'Blossom' },
  ],
  nature: [
    { id: 'nature-1', emoji: '🦋', name: 'Butterfly' },
    { id: 'nature-2', emoji: '🐝', name: 'Bee' },
    { id: 'nature-3', emoji: '🍀', name: 'Four Leaf Clover' },
    { id: 'nature-4', emoji: '🌈', name: 'Rainbow' },
    { id: 'nature-5', emoji: '☀️', name: 'Sun' },
    { id: 'nature-6', emoji: '🌙', name: 'Moon' },
  ],
  doodles: [
    { id: 'doodle-1', emoji: '✏️', name: 'Pencil' },
    { id: 'doodle-2', emoji: '📌', name: 'Pin' },
    { id: 'doodle-3', emoji: '📎', name: 'Paperclip' },
    { id: 'doodle-4', emoji: '✂️', name: 'Scissors' },
    { id: 'doodle-5', emoji: '🎨', name: 'Palette' },
    { id: 'doodle-6', emoji: '🖍️', name: 'Crayon' },
  ],
  celebrations: [
    { id: 'celebrate-1', emoji: '🎉', name: 'Party Popper' },
    { id: 'celebrate-2', emoji: '🎊', name: 'Confetti Ball' },
    { id: 'celebrate-3', emoji: '🎈', name: 'Balloon' },
    { id: 'celebrate-4', emoji: '🎁', name: 'Gift' },
    { id: 'celebrate-5', emoji: '🎂', name: 'Birthday Cake' },
    { id: 'celebrate-6', emoji: '🎀', name: 'Ribbon' },
  ],
};

export const frames = [
  { id: 'frame-1', name: 'Polaroid', style: 'polaroid' },
  { id: 'frame-2', name: 'Vintage', style: 'vintage' },
  { id: 'frame-3', name: 'Rounded', style: 'rounded' },
  { id: 'frame-4', name: 'Dashed', style: 'dashed' },
  { id: 'frame-5', name: 'Double', style: 'double' },
];

export const washiTapes = [
  { id: 'washi-1', pattern: 'dots', color: '#FFB6C1' },
  { id: 'washi-2', pattern: 'stripes', color: '#87CEEB' },
  { id: 'washi-3', pattern: 'stars', color: '#FFD700' },
  { id: 'washi-4', pattern: 'hearts', color: '#FF69B4' },
  { id: 'washi-5', pattern: 'flowers', color: '#98FB98' },
];

export const backgrounds = [
  { id: 'bg-1', name: 'Warm Paper', color: '#F5E6D3' },
  { id: 'bg-2', name: 'Light Cream', color: '#FFF8E7' },
  { id: 'bg-3', name: 'Soft Pink', color: '#FFF0F5' },
  { id: 'bg-4', name: 'Mint', color: '#F0FFF0' },
  { id: 'bg-5', name: 'Sky Blue', color: '#F0F8FF' },
  { id: 'bg-6', name: 'Lavender', color: '#F8F4FF' },
];

export const generateItemId = () => {
  return `item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
