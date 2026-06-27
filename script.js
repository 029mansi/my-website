/* ==========================================================================
   GLOBAL VARIABLES & ELEMENTS
   ========================================================================== */
let currentPage = 0;
const totalPages = 3;

// DOM Elements
const loader = document.getElementById('loader');
const slider = document.getElementById('slider');
const dots = document.querySelectorAll('.dot');
const sections = document.querySelectorAll('.slide-section');

// Page Buttons
const surpriseBtn = document.getElementById('surprise-btn');
const messageBtn = document.getElementById('message-btn');
const restartBtn = document.getElementById('restart-btn');

// Video Player Elements
const video = document.getElementById('birthday-video');
const videoPlayBtn = document.getElementById('video-play-btn');
const videoMuteBtn = document.getElementById('video-mute-btn');
const videoFullscreenBtn = document.getElementById('video-fullscreen-btn');
const progressBar = document.getElementById('progress-bar');
const progressContainer = document.getElementById('progress-container');
const videoTime = document.getElementById('video-time');
const videoOverlay = document.getElementById('video-overlay');

// Emojis Background Elements
const emojiContainer = document.getElementById('emoji-container');
let emojiInterval = null;

// Letter Typewriter Configuration
const letterTextElement = document.getElementById('letter-text');
const letterContent = `There are some people who enter life quietly and somehow make everything softer, warmer, brighter. That person is you. ✨

I hope this year gives you loud laughter, genuine love, and the kind of happiness that stays for a long time.

May every dream sitting silently inside your heart find its way into reality.

And whenever life feels heavy, remember there will always be people cheering for your smile somewhere under the same sky. 💜

Happy Birthday once again.`;

let typewriterIndex = 0;
let typewriterTimer = null;
let isLetterTyped = false;

/* ==========================================================================
   LOADER & INITIALIZATION
   ========================================================================== */
window.addEventListener('load', () => {
  // Add a slight delay for aesthetic transition
  setTimeout(() => {
    loader.style.opacity = 0;
    setTimeout(() => {
      loader.style.display = 'none';
    }, 500);
  }, 1000);
});

/* ==========================================================================
   SPA NAVIGATION LOGIC
   ========================================================================== */
function goToPage(pageIndex) {
  if (pageIndex < 0 || pageIndex >= totalPages) return;
  
  // Update state
  currentPage = pageIndex;
  
  // Slide transition (translate Y based on current page index)
  slider.style.transform = `translateY(-${currentPage * 100}vh)`;
  
  // Update nav dots active class
  dots.forEach((dot, index) => {
    if (index === currentPage) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });

  // Toggle active class on section elements to trigger CSS animations (like floral SVGs)
  sections.forEach((section, index) => {
    if (index === currentPage) {
      section.classList.add('active');
    } else {
      section.classList.remove('active');
    }
  });

  // Handle Page-specific triggers
  handlePageActions(currentPage);
}

// Navigation Dots Click Listeners
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    // Only allow dots navigation after user has interacted with the "surprise" button
    if (currentPage > 0 || index === 0) {
      goToPage(index);
    }
  });
});

function handlePageActions(pageIndex) {
  // Page 1 actions
  if (pageIndex !== 1) {
    pauseVideo();
    stopEmojiShower();
  }

  // Page 2 actions (Celebration Video)
  if (pageIndex === 1) {
    playVideo();
    startEmojiShower();
  }

  // Page 3 actions (Letter Page)
  if (pageIndex === 2) {
    startTypewriter();
  } else {
    resetTypewriter();
  }
}

/* ==========================================================================
   PARTY EMOJIS & SURPRISE EXPLOSION
   ========================================================================== */
const celebrationEmojis = ['🎉', '✨', '🎈', '🥳', '🎂', '🎁', '👑', '💖', '⭐', '🌈'];

// Confetti explosion effect on click
function createConfettiExplosion(x, y) {
  const count = 35;
  for (let i = 0; i < count; i++) {
    const emojiEl = document.createElement('span');
    emojiEl.classList.add('confetti-emoji');
    emojiEl.textContent = celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)];
    
    // Calculate a circular trajectory
    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 180;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - 80; // Arc gravity offset
    const rot = (Math.random() - 0.5) * 540; // Random rotation degrees
    
    emojiEl.style.setProperty('--tx', `${tx}px`);
    emojiEl.style.setProperty('--ty', `${ty}px`);
    emojiEl.style.setProperty('--rot', `${rot}deg`);
    
    // Position starting point
    emojiEl.style.left = `${x}px`;
    emojiEl.style.top = `${y}px`;
    
    document.body.appendChild(emojiEl);
    
    emojiEl.addEventListener('animationend', () => {
      emojiEl.remove();
    });
  }
}

// Click listener for surprise button
surpriseBtn.addEventListener('click', (e) => {
  const rect = surpriseBtn.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  
  // Fire emoji explosion
  createConfettiExplosion(x, y);
  
  // Add styling to button during click animation
  surpriseBtn.style.transform = 'scale(0.95)';
  
  // Go to next page after explosion peaks
  setTimeout(() => {
    surpriseBtn.style.transform = '';
    goToPage(1);
  }, 900);
});

// Next Page navigation from video
messageBtn.addEventListener('click', () => {
  goToPage(2);
});

// Restart the entire presentation
restartBtn.addEventListener('click', () => {
  goToPage(0);
});

// Page 2 Background Floating Emojis Shower
function startEmojiShower() {
  if (emojiInterval) return;
  
  // Spawn one immediately
  spawnFloatingEmoji();
  
  // Set interval to spawn slowly
  emojiInterval = setInterval(() => {
    spawnFloatingEmoji();
  }, 600);
}

function stopEmojiShower() {
  clearInterval(emojiInterval);
  emojiInterval = null;
}

function spawnFloatingEmoji() {
  if (!emojiContainer) return;
  
  const emojiEl = document.createElement('span');
  emojiEl.classList.add('floating-emoji');
  emojiEl.textContent = celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)];
  
  // Random horizontal position, size, and drift width
  const startX = Math.random() * 100;
  const size = 18 + Math.random() * 24;
  const drift = (Math.random() - 0.5) * 80; // random drift width
  const duration = 5 + Math.random() * 5; // random float duration (5-10s)
  
  emojiEl.style.left = `${startX}%`;
  emojiEl.style.fontSize = `${size}px`;
  emojiEl.style.setProperty('--drift', `${drift}px`);
  emojiEl.style.animationDuration = `${duration}s`;
  
  emojiContainer.appendChild(emojiEl);
  
  emojiEl.addEventListener('animationend', () => {
    emojiEl.remove();
  });
}

/* ==========================================================================
   VIDEO PLAYER CONTROLS
   ========================================================================== */
function playVideo() {
  videoOverlay.classList.add('hidden');
  videoPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
  videoPlayBtn.title = 'Pause';
  
  // Play video with audio (since user clicked the CTA button first, browser allows it)
  video.play().catch(err => {
    console.log("Play failed: ", err);
    // Fallback if autoplay is blocked: mute and play
    video.muted = true;
    videoMuteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
    video.play();
  });
}

function pauseVideo() {
  videoOverlay.classList.remove('hidden');
  videoPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  videoPlayBtn.title = 'Play';
  video.pause();
}

function togglePlay() {
  if (video.paused) {
    playVideo();
  } else {
    pauseVideo();
  }
}

// Video elements click and play toggle
videoOverlay.addEventListener('click', togglePlay);
video.addEventListener('click', togglePlay);
videoPlayBtn.addEventListener('click', togglePlay);

// Video Time & Progress Bar Updates
video.addEventListener('timeupdate', () => {
  if (video.duration) {
    const percentage = (video.currentTime / video.duration) * 100;
    progressBar.style.width = `${percentage}%`;
    videoTime.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
  }
});

video.addEventListener('loadedmetadata', () => {
  videoTime.textContent = `0:00 / ${formatTime(video.duration)}`;
});

// Format Seconds to MM:SS string
function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

// Scrubber seeker click logic
progressContainer.addEventListener('click', (e) => {
  const rect = progressContainer.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const width = rect.width;
  const newTime = (clickX / width) * video.duration;
  video.currentTime = newTime;
});

// Volume Mute Button toggle
videoMuteBtn.addEventListener('click', () => {
  if (video.muted) {
    video.muted = false;
    video.volume = 1;
    videoMuteBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
    videoMuteBtn.title = 'Mute';
  } else {
    video.muted = true;
    videoMuteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
    videoMuteBtn.title = 'Unmute';
  }
});

// Fullscreen capability toggle
videoFullscreenBtn.addEventListener('click', () => {
  if (!document.fullscreenElement) {
    video.requestFullscreen().catch(err => {
      alert(`Error trying to enable full-screen mode: ${err.message}`);
    });
  } else {
    document.exitFullscreen();
  }
});

/* ==========================================================================
   LETTER TYPEWRITER ANIMATION
   ========================================================================== */
function startTypewriter() {
  if (isLetterTyped) {
    // If already typed, show full text and hide cursor
    letterTextElement.textContent = letterContent;
    const cursor = document.querySelector('.typewriter-cursor');
    if (cursor) cursor.style.display = 'none';
    return;
  }
  
  // Clear any existing typing loop
  resetTypewriter();
  
  typewriterIndex = 0;
  letterTextElement.textContent = '';
  
  const cursor = document.querySelector('.typewriter-cursor');
  if (cursor) cursor.style.display = 'inline';
  
  typewriterTimer = setInterval(() => {
    if (typewriterIndex < letterContent.length) {
      letterTextElement.textContent += letterContent.charAt(typewriterIndex);
      typewriterIndex++;
      
      // Auto scroll container down if text overflows
      const wrapper = document.querySelector('.letter-body-wrapper');
      if (wrapper) {
        wrapper.scrollTop = wrapper.scrollHeight;
      }
    } else {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
      isLetterTyped = true;
      
      // Hide blinking cursor when typing is done
      if (cursor) {
        cursor.style.display = 'none';
      }
    }
  }, 40); // 40ms typing delay per letter (smooth and fast enough to read)
}

function resetTypewriter() {
  if (typewriterTimer) {
    clearInterval(typewriterTimer);
    typewriterTimer = null;
  }
  
  // Only clear text if we are resetting before typing finishes
  if (!isLetterTyped) {
    letterTextElement.textContent = '';
  }
}

// Reset typing flag if user clicks "Start Again" to allow retyping
restartBtn.addEventListener('click', () => {
  isLetterTyped = false;
  goToPage(0);
});

/* ==========================================================================
   SCROLL & SWIPE SURFACE NAVIGATION
   ========================================================================== */
let isTransitioning = false;

// Mouse Wheel Scroll Listener
window.addEventListener('wheel', (e) => {
  if (isTransitioning) return;

  // Threshold check to avoid hyper-sensitivity
  if (Math.abs(e.deltaY) < 30) return;

  if (e.deltaY > 0) {
    // Scroll Down -> Next Page
    if (currentPage < totalPages - 1) {
      isTransitioning = true;
      if (currentPage === 0) {
        // If on page 1, trigger the full surprise sequence
        surpriseBtn.click();
      } else {
        goToPage(currentPage + 1);
      }
      setTimeout(() => { isTransitioning = false; }, 1000);
    }
  } else {
    // Scroll Up -> Previous Page
    if (currentPage > 0) {
      isTransitioning = true;
      goToPage(currentPage - 1);
      setTimeout(() => { isTransitioning = false; }, 1000);
    }
  }
}, { passive: true });

// Mobile Touch Swipe Gesture Support
let touchStartY = 0;
let touchStartX = 0;

window.addEventListener('touchstart', (e) => {
  touchStartY = e.touches[0].clientY;
  touchStartX = e.touches[0].clientX;
}, { passive: true });

window.addEventListener('touchend', (e) => {
  if (isTransitioning) return;

  const touchEndY = e.changedTouches[0].clientY;
  const touchEndX = e.changedTouches[0].clientX;

  const diffY = touchStartY - touchEndY;
  const diffX = touchStartX - touchEndX;

  // Check if swipe is vertical and meets threshold (50px)
  if (Math.abs(diffY) > 50 && Math.abs(diffY) > Math.abs(diffX)) {
    if (diffY > 0) {
      // Swiped Up -> Next Page
      if (currentPage < totalPages - 1) {
        isTransitioning = true;
        if (currentPage === 0) {
          surpriseBtn.click();
        } else {
          goToPage(currentPage + 1);
        }
        setTimeout(() => { isTransitioning = false; }, 1000);
      }
    } else {
      // Swiped Down -> Previous Page
      if (currentPage > 0) {
        isTransitioning = true;
        goToPage(currentPage - 1);
        setTimeout(() => { isTransitioning = false; }, 1000);
      }
    }
  }
}, { passive: true });

