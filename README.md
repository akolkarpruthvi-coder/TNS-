# Personal Music Player

A fully functional, responsive personal music player web application built with HTML, CSS, and vanilla JavaScript. Features a modern dark theme, playlist management, voice search, and persistent user preferences.

## Features

### Core Playback Features
- **Play/Pause Control** - Toggle playback with animated button state changes
- **Track Navigation** - Next and previous track buttons with shuffle support
- **Seek Bar** - Interactive progress bar showing playback position with click/drag to seek
- **Volume Control** - Volume slider with mute/unmute toggle
- **Time Display** - Live current time and total duration (mm:ss format)
- **Autoplay** - Automatically plays next song when current track ends
- **Shuffle Mode** - Randomizes playlist order with visual indicator
- **Repeat Modes** - Repeat off, repeat all, or repeat one song

### Playlist & Song Data
- **Dynamic Playlist** - 12 sample songs with metadata loaded from JSON
- **Fallback System** - Gracefully handles JSON fetch failures with built-in fallback data
- **Visual Playlist** - Scrollable list with album thumbnails, titles, and artists
- **Active Song Highlighting** - Visual indication of currently playing song
- **Click to Play** - Start playback by clicking any song in the playlist

### Now Playing Section
- **Large Album Art** - Displays current song's album artwork
- **Song Information** - Shows song title and artist name
- **Smooth Transitions** - CSS animations when album art or song changes
- **Button Animations** - Scale/pulse effects on control button interactions

### Recently Played
- **Track History** - Maintains list of recently played songs (max 10)
- **Persistent Storage** - Survives page reloads using localStorage
- **Dedicated View** - Separate tab to view recently played tracks

### Favorites
- **Heart Toggle** - Mark/unmark songs as favorites with heart icon
- **Favorites View** - Dedicated tab showing only favorited songs
- **Persistent Storage** - Favorite status saved in localStorage

### Search
- **Real-time Search** - Filters playlist by song title or artist as you type
- **Voice Search** - Web Speech API integration for hands-free search
- **Graceful Degradation** - Hides voice button if browser doesn't support speech recognition

### Navigation
- **Tab System** - Easy navigation between All Songs, Recently Played, and Favorites
- **Active State** - Visual indication of current view
- **Consistent Rendering** - Reuses song item component across all views

### Design
- **Modern Dark Theme** - Clean, professional dark color scheme
- **Responsive Layout** - Works seamlessly on mobile, tablet, and desktop
- **CSS Animations** - Smooth transitions for all interactions
- **Custom Scrollbars** - Styled scrollbars matching the theme

### Bonus Features
- **Visitor Counter** - Tracks and persists visit count in localStorage
- **Keyboard Shortcuts** - Efficient control without mouse:
  - `Space` - Play/Pause
  - `Arrow Left/Right` - Seek backward/forward 10 seconds
  - `Shift + Arrow Left/Right` - Previous/Next song
  - `Arrow Up/Down` - Volume up/down
  - `M` - Mute/Unmute
  - `S` - Toggle shuffle
  - `R` - Toggle repeat mode
  - `F` - Toggle favorite for current song

## Project Structure

```
music-player/
├── index.html          # Main HTML structure
├── style.css           # All styling and responsive design
├── script.js           # Application logic and features
├── songs.json          # Song data (12 sample tracks)
├── assets/             # Media files folder
│   ├── albums/         # Album artwork images
│   ├── songs/          # Audio files (MP3)
│   └── default-album.png  # Fallback album art
└── README.md           # This file
```

## Setup Instructions

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- Local web server (required for JSON fetch to work)

### Local Development

1. **Clone or download** the project files to your local machine

2. **Add your media files**:
   - Place audio files in `assets/songs/` directory
   - Place album artwork in `assets/albums/` directory
   - Update file paths in `songs.json` to match your actual files

3. **Start a local server** (choose one method):

   **Option A: Python**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```

   **Option B: Node.js (http-server)**
   ```bash
   npx http-server -p 8000
   ```

   **Option C: VS Code Live Server Extension**
   - Install the "Live Server" extension
   - Right-click on `index.html`
   - Select "Open with Live Server"

   **Option D: PHP**
   ```bash
   php -S localhost:8000
   ```

4. **Open in browser**:
   - Navigate to `http://localhost:8000`
   - The music player should load and be ready to use

### Customizing Songs

To use your own music library:

1. **Organize your files**:
   ```
   assets/
   ├── songs/
   │   ├── your-song-1.mp3
   │   ├── your-song-2.mp3
   │   └── ...
   └── albums/
       ├── album-art-1.jpg
       ├── album-art-2.jpg
       └── ...
   ```

2. **Edit `songs.json`**:
   ```json
   [
       {
           "id": 1,
           "title": "Your Song Title",
           "artist": "Artist Name",
           "file": "assets/songs/your-song-1.mp3",
           "albumArt": "assets/albums/album-art-1.jpg",
           "favorite": false
       }
   ]
   ```

3. **Add a default image**:
   - Place a default album art image as `assets/default-album.png`
   - This will be used for songs without album art

## Deployment

### GitHub Pages

1. **Create a GitHub repository** and push your project files

2. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Select source: "Deploy from a branch"
   - Select branch: "main" (or your default branch)
   - Click Save

3. **Access your site**:
   - Wait a few minutes for deployment
   - Your site will be available at `https://yourusername.github.io/repository-name`

### Other Hosting Platforms

The player can be deployed to any static hosting service:
- **Netlify** - Drag and drop the project folder
- **Vercel** - Connect your GitHub repository
- **Surge.sh** - Run `surge` in the project directory
- **AWS S3** - Upload files and enable static website hosting

## Known Limitations

- **Local Server Required**: The `fetch()` API for loading `songs.json` requires a local server due to CORS restrictions. Opening `index.html` directly will use the fallback song data.
- **Voice Search Support**: Voice search only works in browsers that support the Web Speech API (primarily Chrome and Edge). The button is hidden in unsupported browsers.
- **Audio File Formats**: The player uses the HTML5 Audio element, which supports MP3, WAV, OGG, and other browser-supported formats. Ensure your audio files are in a compatible format.
- **No Backend**: The visitor counter is client-side only (localStorage). For accurate analytics, integrate with a backend service or analytics platform.

## Browser Compatibility

- **Chrome/Edge**: Full support including voice search
- **Firefox**: Full support except voice search
- **Safari**: Full support except voice search
- **Mobile Browsers**: Full support on iOS and Android

## Technical Details

- **No Frameworks**: Built entirely with vanilla JavaScript
- **State Management**: Encapsulated state object to avoid global variable pollution
- **LocalStorage**: Persists favorites, recently played, and visitor count
- **CSS Variables**: Easy theming with CSS custom properties
- **Responsive Design**: Mobile-first approach with media queries
- **Accessibility**: Semantic HTML and keyboard navigation support

## Future Enhancements

Potential features for future versions:
- Drag-and-drop playlist reordering
- Playlist creation and management
- Lyrics display
- Equalizer visualization
- Background music playback
- Integration with streaming services
- User accounts and cloud sync

## License

This project is open source and available for personal and educational use.

## Support

For issues or questions, please refer to the code comments or create an issue in the repository.

---

**Note**: This is a demonstration project. For production use, consider adding proper error handling, loading states, and backend integration for features like user authentication and cloud storage.
