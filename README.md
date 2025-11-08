# MemoirBox - The Animated Scrapbook

A beautiful, nostalgic digital scrapbook that feels like holding a physical one — complete with animated page turns, stickers, music, and a secure lock screen.

##  Features

### **Secure Lock Screen**
- Set a 4-digit PIN on first use
- Encrypted PIN storage using CryptoJS
- Beautiful unlock animation
- Prevents unauthorized access to your memories

###  **Real Scrapbook Feel**
- Smooth page-turning animations with 3D transforms
- Paper texture backgrounds with warm tones
- Realistic page curl effects
- Binding holes for authentic look
- Gentle page sway animations

###  **Sticker & Decoration Box**
- **6 Categories**: Hearts, Stars, Flowers, Nature, Doodles, Celebrations
- **Drag & Drop**: Intuitive sticker placement
- **Washi Tapes**: Multiple patterns and colors
- **Photo Frames**: Polaroid, Vintage, Rounded, Dashed, Double
- **Background Colors**: 6 beautiful paper tones

###  **Rich Media Support**
- Upload and display photos with full image preservation (no cropping)
- Embed video clips with playback controls
- Add text boxes with handwritten fonts
- **Double-click text to edit** with live editing
- Drag, rotate (left/right), and resize all items
- **Blue resize handle** on images and videos
- Apply decorative frames to photos (5 styles)

###  **Page Music**
- Attach background music to any page
- Auto-play with fade-in/fade-out effects
- Supports MP3, WAV, and OGG formats
- Music indicator on pages

###  **Beautiful Animations**
- Floating stickers with gentle motion
- Smooth page transitions
- Fade-in effects for page items
- Interactive hover effects
- Sound effects for interactions


##  How to Use

### Item Controls (Universal)
When you **click on any item** (sticker, photo, video, text, washi tape):
- **Blue dashed border** appears showing it's selected
- **Control buttons** appear above/below the item:
  -  **Rotate Left** - Counter-clockwise 15°
  -  **Rotate Right** - Clockwise 15°
  -  **Delete** - Remove item
- **For images/videos only**: Blue resize handle in bottom-right corner
- **For text only**: Double-click to edit content

### Exporting Your Scrapbook
1. Click the Download button (⬇)
2. Save the ZIP file
3. Share with friends or backup your memories

##  Tech Stack

| Component | Technology |
|-----------|-----------|
| **Frontend** | React 18 + Vite |
| **Styling** | Tailwind CSS |
| **Animations** | Framer Motion |
| **Drag & Drop** | react-draggable |
| **Storage** | IndexedDB (localforage) |
| **Audio** | Howler.js + Web Audio API |
| **Security** | CryptoJS (SHA-256) |
| **Icons** | Lucide React |
| **Export** | JSZip + FileSaver |

##  Project Structure

```
MemoirBox/
├── src/
│   ├── components/
│   │   ├── LockScreen.jsx      # PIN authentication
│   │   ├── Scrapbook.jsx       # Main scrapbook container
│   │   ├── Page.jsx            # Individual page component
│   │   ├── DraggableItem.jsx   # Draggable stickers/media
│   │   ├── StickerBox.jsx      # Sticker selection panel
│   │   └── Toolbar.jsx         # Settings and controls
│   ├── utils/
│   │   ├── storage.js          # IndexedDB operations
│   │   ├── sounds.js           # Sound effects manager
│   │   └── stickers.js         # Sticker data
│   ├── App.jsx                 # Root component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── public/                     # Static assets
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```








