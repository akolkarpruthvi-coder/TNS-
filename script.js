// Music Player Application - Main JavaScript File

// State Management - Encapsulated state object
const state = {
    songs: [],                    // Array of song objects
    currentSongIndex: 0,          // Index of currently playing song
    isPlaying: false,             // Playback state
    isShuffle: false,             // Shuffle mode
    repeatMode: 'off',            // 'off', 'one', 'all'
    volume: 0.8,                  // Volume level (0-1)
    isMuted: false,               // Mute state
    currentView: 'all-songs',     // Current active view
    recentlyPlayed: [],           // Recently played songs array
    favorites: [],                // Favorite song IDs
    searchQuery: '',              // Current search query
    originalPlaylist: []          // Original playlist order for shuffle
};

// DOM Elements
const elements = {
    audioPlayer: document.getElementById('audio-player'),
    playBtn: document.getElementById('play-btn'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),
    shuffleBtn: document.getElementById('shuffle-btn'),
    repeatBtn: document.getElementById('repeat-btn'),
    progressBar: document.getElementById('progress-bar'),
    currentTime: document.getElementById('current-time'),
    duration: document.getElementById('duration'),
    volumeSlider: document.getElementById('volume-slider'),
    muteBtn: document.getElementById('mute-btn'),
    albumArt: document.getElementById('album-art'),
    songTitle: document.getElementById('song-title'),
    songArtist: document.getElementById('song-artist'),
    playlist: document.getElementById('playlist'),
    searchInput: document.getElementById('search-input'),
    voiceSearchBtn: document.getElementById('voice-search-btn'),
    favoriteBtn: document.getElementById('favorite-btn'),
    navTabs: document.querySelectorAll('.nav-tab'),
    noResults: document.getElementById('no-results'),
    voiceStatus: document.getElementById('voice-status'),
    visitorCount: document.getElementById('visitor-count')
};

// Initialize the application
async function init() {
    loadFromLocalStorage();
    await loadSongs();
    setupEventListeners();
    updateVisitorCounter();
    renderPlaylist();
}

// Load songs from JSON file or fallback to local array
async function loadSongs() {
    try {
        const response = await fetch('songs.json');
        if (!response.ok) throw new Error('Failed to fetch songs.json');
        state.songs = await response.json();
    } catch (error) {
        console.log('Using fallback song data:', error.message);
        state.songs = getFallbackSongs();
    }
    
    // Store original playlist order for shuffle
    state.originalPlaylist = [...state.songs];
    
    // Load favorite status from localStorage
    state.songs.forEach(song => {
        if (state.favorites.includes(song.id)) {
            song.favorite = true;
        }
    });
}

// Fallback song data if JSON fetch fails
function getFallbackSongs() {
    return [
        {
            id: 1,
            title: "Blinding Lights",
            artist: "The Weeknd",
            file: "assets/songs/blinding-lights.mp3",
            albumArt: "assets/albums/blinding-lights.jpg",
            favorite: false
        },
        {
            id: 2,
            title: "Shape of You",
            artist: "Ed Sheeran",
            file: "assets/songs/shape-of-you.mp3",
            albumArt: "assets/albums/shape-of-you.jpg",
            favorite: false
        },
        {
            id: 3,
            title: "Dance Monkey",
            artist: "Tones and I",
            file: "assets/songs/dance-monkey.mp3",
            albumArt: "assets/albums/dance-monkey.jpg",
            favorite: false
        },
        {
            id: 4,
            title: "Someone You Loved",
            artist: "Lewis Capaldi",
            file: "assets/songs/someone-you-loved.mp3",
            albumArt: "assets/albums/someone-you-loved.jpg",
            favorite: false
        },
        {
            id: 5,
            title: "Bad Guy",
            artist: "Billie Eilish",
            file: "assets/songs/bad-guy.mp3",
            albumArt: "assets/albums/bad-guy.jpg",
            favorite: false
        },
        {
            id: 6,
            title: "Watermelon Sugar",
            artist: "Harry Styles",
            file: "assets/songs/watermelon-sugar.mp3",
            albumArt: "assets/albums/watermelon-sugar.jpg",
            favorite: false
        },
        {
            id: 7,
            title: "Levitating",
            artist: "Dua Lipa",
            file: "assets/songs/levitating.mp3",
            albumArt: "assets/albums/levitating.jpg",
            favorite: false
        },
        {
            id: 8,
            title: "Stay",
            artist: "The Kid LAROI & Justin Bieber",
            file: "assets/songs/stay.mp3",
            albumArt: "assets/albums/stay.jpg",
            favorite: false
        },
        {
            id: 9,
            title: "Heat Waves",
            artist: "Glass Animals",
            file: "assets/songs/heat-waves.mp3",
            albumArt: "assets/albums/heat-waves.jpg",
            favorite: false
        },
        {
            id: 10,
            title: "drivers license",
            artist: "Olivia Rodrigo",
            file: "assets/songs/drivers-license.mp3",
            albumArt: "assets/albums/drivers-license.jpg",
            favorite: false
        },
        {
            id: 11,
            title: "Peaches",
            artist: "Justin Bieber",
            file: "assets/songs/peaches.mp3",
            albumArt: "assets/albums/peaches.jpg",
            favorite: false
        },
        {
            id: 12,
            title: "Montero",
            artist: "Lil Nas X",
            file: "assets/songs/montero.mp3",
            albumArt: "assets/albums/montero.jpg",
            favorite: false
        }
    ];
}

// Load data from localStorage
function loadFromLocalStorage() {
    const savedFavorites = localStorage.getItem('musicPlayer_favorites');
    const savedRecentlyPlayed = localStorage.getItem('musicPlayer_recentlyPlayed');
    const savedVisitorCount = localStorage.getItem('musicPlayer_visitorCount');
    
    if (savedFavorites) {
        state.favorites = JSON.parse(savedFavorites);
    }
    
    if (savedRecentlyPlayed) {
        state.recentlyPlayed = JSON.parse(savedRecentlyPlayed);
    }
    
    if (savedVisitorCount) {
        elements.visitorCount.textContent = savedVisitorCount;
    }
}

// Save data to localStorage
function saveToLocalStorage() {
    localStorage.setItem('musicPlayer_favorites', JSON.stringify(state.favorites));
    localStorage.setItem('musicPlayer_recentlyPlayed', JSON.stringify(state.recentlyPlayed));
}

// Update visitor counter
function updateVisitorCounter() {
    let count = parseInt(localStorage.getItem('musicPlayer_visitorCount') || '0');
    count++;
    localStorage.setItem('musicPlayer_visitorCount', count.toString());
    elements.visitorCount.textContent = count;
}

// Setup all event listeners
function setupEventListeners() {
    // Playback controls
    elements.playBtn.addEventListener('click', togglePlayPause);
    elements.prevBtn.addEventListener('click', prevSong);
    elements.nextBtn.addEventListener('click', nextSong);
    elements.shuffleBtn.addEventListener('click', toggleShuffle);
    elements.repeatBtn.addEventListener('click', toggleRepeat);
    
    // Progress bar
    elements.progressBar.addEventListener('input', seekTo);
    elements.audioPlayer.addEventListener('timeupdate', updateProgress);
    elements.audioPlayer.addEventListener('loadedmetadata', updateDuration);
    elements.audioPlayer.addEventListener('ended', handleSongEnd);
    
    // Volume controls
    elements.volumeSlider.addEventListener('input', changeVolume);
    elements.muteBtn.addEventListener('click', toggleMute);
    
    // Search
    elements.searchInput.addEventListener('input', handleSearch);
    elements.voiceSearchBtn.addEventListener('click', startVoiceSearch);
    
    // Favorite
    elements.favoriteBtn.addEventListener('click', toggleCurrentFavorite);
    
    // Navigation tabs
    elements.navTabs.forEach(tab => {
        tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);
}

// Play a specific song by index
function playSong(index) {
    if (index < 0 || index >= state.songs.length) return;
    
    state.currentSongIndex = index;
    const song = state.songs[index];
    
    // Update audio source
    elements.audioPlayer.src = song.file;
    elements.audioPlayer.load();
    
    // Update UI
    updateNowPlaying(song);
    
    // Add to recently played
    addToRecentlyPlayed(song);
    
    // Play the song
    elements.audioPlayer.play()
        .then(() => {
            state.isPlaying = true;
            updatePlayButton();
        })
        .catch(error => {
            console.error('Error playing song:', error);
            state.isPlaying = false;
            updatePlayButton();
        });
}

// Toggle play/pause
function togglePlayPause() {
    if (state.songs.length === 0) return;
    
    if (state.isPlaying) {
        pauseSong();
    } else {
        if (elements.audioPlayer.src) {
            resumeSong();
        } else {
            playSong(state.currentSongIndex);
        }
    }
}

// Pause the current song
function pauseSong() {
    elements.audioPlayer.pause();
    state.isPlaying = false;
    updatePlayButton();
}

// Resume the current song
function resumeSong() {
    elements.audioPlayer.play()
        .then(() => {
            state.isPlaying = true;
            updatePlayButton();
        })
        .catch(error => {
            console.error('Error resuming song:', error);
        });
}

// Play next song
function nextSong() {
    if (state.songs.length === 0) return;
    
    let nextIndex;
    
    if (state.isShuffle) {
        // Random song (different from current)
        do {
            nextIndex = Math.floor(Math.random() * state.songs.length);
        } while (nextIndex === state.currentSongIndex && state.songs.length > 1);
    } else {
        // Next in sequence
        nextIndex = (state.currentSongIndex + 1) % state.songs.length;
    }
    
    playSong(nextIndex);
}

// Play previous song
function prevSong() {
    if (state.songs.length === 0) return;
    
    let prevIndex;
    
    if (state.isShuffle) {
        // Random song (different from current)
        do {
            prevIndex = Math.floor(Math.random() * state.songs.length);
        } while (prevIndex === state.currentSongIndex && state.songs.length > 1);
    } else {
        // Previous in sequence
        prevIndex = (state.currentSongIndex - 1 + state.songs.length) % state.songs.length;
    }
    
    playSong(prevIndex);
}

// Toggle shuffle mode
function toggleShuffle() {
    state.isShuffle = !state.isShuffle;
    elements.shuffleBtn.classList.toggle('active', state.isShuffle);
    
    if (state.isShuffle) {
        // Shuffle the playlist
        state.songs = shuffleArray([...state.originalPlaylist]);
    } else {
        // Restore original order
        state.songs = [...state.originalPlaylist];
        // Update current index to match the original position
        const currentSong = state.songs[state.currentSongIndex];
        state.currentSongIndex = state.originalPlaylist.findIndex(s => s.id === currentSong.id);
    }
    
    renderPlaylist();
}

// Shuffle array using Fisher-Yates algorithm
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Toggle repeat mode
function toggleRepeat() {
    const modes = ['off', 'all', 'one'];
    const currentIndex = modes.indexOf(state.repeatMode);
    state.repeatMode = modes[(currentIndex + 1) % modes.length];
    
    // Update button appearance
    elements.repeatBtn.classList.toggle('active', state.repeatMode !== 'off');
    
    // Update button icon based on mode
    if (state.repeatMode === 'one') {
        elements.repeatBtn.innerHTML = '<span>🔂</span>';
    } else {
        elements.repeatBtn.innerHTML = '<span>🔁</span>';
    }
}

// Handle song end
function handleSongEnd() {
    if (state.repeatMode === 'one') {
        // Repeat current song
        elements.audioPlayer.currentTime = 0;
        elements.audioPlayer.play();
    } else if (state.repeatMode === 'all' || state.currentSongIndex < state.songs.length - 1) {
        // Play next song
        nextSong();
    } else {
        // Stop at end of playlist
        state.isPlaying = false;
        updatePlayButton();
    }
}

// Update progress bar
function updateProgress() {
    const { currentTime, duration } = elements.audioPlayer;
    
    if (duration) {
        const progressPercent = (currentTime / duration) * 100;
        elements.progressBar.value = progressPercent;
        elements.currentTime.textContent = formatTime(currentTime);
    }
}

// Update duration display
function updateDuration() {
    elements.duration.textContent = formatTime(elements.audioPlayer.duration);
}

// Seek to specific position
function seekTo() {
    const seekTime = (elements.progressBar.value / 100) * elements.audioPlayer.duration;
    elements.audioPlayer.currentTime = seekTime;
}

// Change volume
function changeVolume() {
    state.volume = elements.volumeSlider.value / 100;
    elements.audioPlayer.volume = state.volume;
    
    if (state.volume === 0) {
        state.isMuted = true;
        elements.muteBtn.innerHTML = '<span>🔇</span>';
    } else {
        state.isMuted = false;
        elements.muteBtn.innerHTML = '<span>🔊</span>';
    }
}

// Toggle mute
function toggleMute() {
    state.isMuted = !state.isMuted;
    
    if (state.isMuted) {
        elements.audioPlayer.volume = 0;
        elements.volumeSlider.value = 0;
        elements.muteBtn.innerHTML = '<span>🔇</span>';
    } else {
        elements.audioPlayer.volume = state.volume;
        elements.volumeSlider.value = state.volume * 100;
        elements.muteBtn.innerHTML = '<span>🔊</span>';
    }
}

// Update now playing display
function updateNowPlaying(song) {
    // Add animation class
    elements.albumArt.classList.add('changing');
    
    setTimeout(() => {
        elements.albumArt.src = song.albumArt || 'assets/default-album.png';
        elements.songTitle.textContent = song.title;
        elements.songArtist.textContent = song.artist;
        
        // Update favorite button
        updateFavoriteButton(song);
        
        // Remove animation class
        setTimeout(() => {
            elements.albumArt.classList.remove('changing');
        }, 100);
    }, 250);
    
    // Update playlist highlighting
    renderPlaylist();
}

// Update play button icon
function updatePlayButton() {
    elements.playBtn.innerHTML = state.isPlaying ? '<span>⏸️</span>' : '<span>▶️</span>';
}

// Format time in mm:ss
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Render playlist based on current view
function renderPlaylist() {
    let songsToRender = [];
    
    switch (state.currentView) {
        case 'all-songs':
            songsToRender = state.songs;
            break;
        case 'recently-played':
            songsToRender = state.recentlyPlayed.map(id => 
                state.songs.find(s => s.id === id)
            ).filter(Boolean);
            break;
        case 'favorites':
            songsToRender = state.songs.filter(song => 
                state.favorites.includes(song.id)
            );
            break;
    }
    
    // Apply search filter
    if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        songsToRender = songsToRender.filter(song =>
            song.title.toLowerCase().includes(query) ||
            song.artist.toLowerCase().includes(query)
        );
    }
    
    // Clear playlist
    elements.playlist.innerHTML = '';
    
    // Show/hide no results message
    elements.noResults.style.display = songsToRender.length === 0 ? 'block' : 'none';
    
    // Render each song
    songsToRender.forEach((song, index) => {
        const songItem = createSongItem(song, index);
        elements.playlist.appendChild(songItem);
    });
}

// Create a song item element
function createSongItem(song, index) {
    const item = document.createElement('div');
    item.className = 'song-item';
    
    // Check if this is the currently playing song
    const isCurrentSong = state.songs[state.currentSongIndex]?.id === song.id;
    if (isCurrentSong) {
        item.classList.add('active');
        if (state.isPlaying) {
            item.classList.add('playing');
        }
    }
    
    item.innerHTML = `
        <img src="${song.albumArt || 'assets/default-album.png'}" alt="${song.title}" class="song-thumbnail">
        <div class="song-details">
            <div class="song-title">${song.title}</div>
            <div class="song-artist">${song.artist}</div>
        </div>
        <div class="song-actions">
            <button class="favorite-toggle ${state.favorites.includes(song.id) ? 'favorited' : ''}" data-id="${song.id}">
                ${state.favorites.includes(song.id) ? '❤️' : '🤍'}
            </button>
        </div>
    `;
    
    // Click to play
    item.addEventListener('click', (e) => {
        if (!e.target.classList.contains('favorite-toggle')) {
            const songIndex = state.songs.findIndex(s => s.id === song.id);
            if (songIndex !== -1) {
                playSong(songIndex);
            }
        }
    });
    
    // Favorite toggle
    const favoriteBtn = item.querySelector('.favorite-toggle');
    favoriteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(song.id);
    });
    
    return item;
}

// Handle search input
function handleSearch(e) {
    state.searchQuery = e.target.value;
    renderPlaylist();
}

// Start voice search
function startVoiceSearch() {
    // Check if browser supports Web Speech API
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        showVoiceStatus('Voice search not supported in this browser');
        elements.voiceSearchBtn.style.display = 'none';
        return;
    }
    
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    
    elements.voiceSearchBtn.classList.add('listening');
    showVoiceStatus('Listening...');
    
    recognition.start();
    
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        elements.searchInput.value = transcript;
        state.searchQuery = transcript;
        renderPlaylist();
        showVoiceStatus(`Found: "${transcript}"`);
        
        setTimeout(() => {
            hideVoiceStatus();
        }, 2000);
    };
    
    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        showVoiceStatus('Error recognizing speech');
        elements.voiceSearchBtn.classList.remove('listening');
        
        setTimeout(() => {
            hideVoiceStatus();
        }, 2000);
    };
    
    recognition.onend = () => {
        elements.voiceSearchBtn.classList.remove('listening');
    };
}

// Show voice status message
function showVoiceStatus(message) {
    elements.voiceStatus.textContent = message;
    elements.voiceStatus.classList.add('show');
}

// Hide voice status message
function hideVoiceStatus() {
    elements.voiceStatus.classList.remove('show');
}

// Switch between tabs
function switchTab(tabName) {
    state.currentView = tabName;
    
    // Update active tab styling
    elements.navTabs.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.tab === tabName);
    });
    
    renderPlaylist();
}

// Toggle favorite for current song
function toggleCurrentFavorite() {
    const currentSong = state.songs[state.currentSongIndex];
    if (currentSong) {
        toggleFavorite(currentSong.id);
    }
}

// Toggle favorite status
function toggleFavorite(songId) {
    const index = state.favorites.indexOf(songId);
    
    if (index === -1) {
        // Add to favorites
        state.favorites.push(songId);
    } else {
        // Remove from favorites
        state.favorites.splice(index, 1);
    }
    
    // Update song data
    const song = state.songs.find(s => s.id === songId);
    if (song) {
        song.favorite = index === -1;
    }
    
    // Save to localStorage
    saveToLocalStorage();
    
    // Update UI
    renderPlaylist();
    updateFavoriteButton(state.songs[state.currentSongIndex]);
}

// Update favorite button in now playing panel
function updateFavoriteButton(song) {
    if (song && state.favorites.includes(song.id)) {
        elements.favoriteBtn.classList.add('favorited');
        elements.favoriteBtn.innerHTML = '<span>❤️</span>';
    } else {
        elements.favoriteBtn.classList.remove('favorited');
        elements.favoriteBtn.innerHTML = '<span>🤍</span>';
    }
}

// Add song to recently played
function addToRecentlyPlayed(song) {
    // Remove if already in list
    const index = state.recentlyPlayed.indexOf(song.id);
    if (index !== -1) {
        state.recentlyPlayed.splice(index, 1);
    }
    
    // Add to beginning
    state.recentlyPlayed.unshift(song.id);
    
    // Keep only last 10
    if (state.recentlyPlayed.length > 10) {
        state.recentlyPlayed = state.recentlyPlayed.slice(0, 10);
    }
    
    // Save to localStorage
    saveToLocalStorage();
}

// Handle keyboard shortcuts
function handleKeyboardShortcuts(e) {
    // Don't trigger if typing in search input
    if (e.target === elements.searchInput) return;
    
    switch (e.code) {
        case 'Space':
            e.preventDefault();
            togglePlayPause();
            break;
        case 'ArrowRight':
            e.preventDefault();
            if (e.shiftKey) {
                nextSong();
            } else {
                // Seek forward 10 seconds
                elements.audioPlayer.currentTime = Math.min(
                    elements.audioPlayer.duration,
                    elements.audioPlayer.currentTime + 10
                );
            }
            break;
        case 'ArrowLeft':
            e.preventDefault();
            if (e.shiftKey) {
                prevSong();
            } else {
                // Seek backward 10 seconds
                elements.audioPlayer.currentTime = Math.max(
                    0,
                    elements.audioPlayer.currentTime - 10
                );
            }
            break;
        case 'ArrowUp':
            e.preventDefault();
            // Increase volume
            const newVolumeUp = Math.min(100, parseInt(elements.volumeSlider.value) + 10);
            elements.volumeSlider.value = newVolumeUp;
            changeVolume();
            break;
        case 'ArrowDown':
            e.preventDefault();
            // Decrease volume
            const newVolumeDown = Math.max(0, parseInt(elements.volumeSlider.value) - 10);
            elements.volumeSlider.value = newVolumeDown;
            changeVolume();
            break;
        case 'KeyM':
            e.preventDefault();
            toggleMute();
            break;
        case 'KeyS':
            e.preventDefault();
            toggleShuffle();
            break;
        case 'KeyR':
            e.preventDefault();
            toggleRepeat();
            break;
        case 'KeyF':
            e.preventDefault();
            toggleCurrentFavorite();
            break;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
