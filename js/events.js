/**
 * Snow Flower - Event Handlers
 * Manages all user interactions and event listeners
 */

import { MODE_PAINT, MODE_PLAY, PLAYING_FLASH_DURATION } from './constants.js';
import { state, toggleMode } from './state.js';
import { toggleNote } from './scale.js';
import { getFrequencyForKey, playPluck } from './audio.js';

// ============================================
// Key Interaction Handlers
// ============================================

/**
 * Handle key click based on current mode
 * @param {Event} e - Click event
 */
function handleKeyClick(e) {
  const key = e.currentTarget;
  
  if (state.mode === MODE_PAINT) {
    // Paint mode: Toggle color for all keys with this note
    const noteIndex = parseInt(key.dataset.note, 10);
    toggleNote(noteIndex);
    
  } else if (state.mode === MODE_PLAY) {
    // Play mode: Play sound
    const stringIndex = parseInt(key.dataset.string, 10);
    const fret = parseInt(key.dataset.fret, 10);
    
    const frequency = getFrequencyForKey(stringIndex, fret);
    playPluck(frequency);
    
    // Visual feedback: brief highlight
    key.classList.add('playing');
    setTimeout(() => key.classList.remove('playing'), PLAYING_FLASH_DURATION);
  }
}

/**
 * Handle key keyboard interaction (Enter/Space on focused key)
 * @param {Event} e - Keyboard event
 */
function handleKeyKeyboard(e) {
  if (e.code === 'Enter' || e.code === 'Space') {
    e.preventDefault();
    handleKeyClick(e);
  }
}

// ============================================
// Event Listener Setup
// ============================================

/**
 * Setup all event listeners for the application
 */
export function setupEventListeners() {
  // Mode toggle button
  const toggleButton = document.getElementById('mode-toggle');
  toggleButton.addEventListener('click', toggleMode);
  
  // Keyboard shortcut: Space to toggle mode (only when body is focused)
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && e.target === document.body) {
      e.preventDefault();
      toggleMode();
    }
  });
  
  // Key click and keyboard handlers
  const allKeys = document.querySelectorAll('.key');
  allKeys.forEach(key => {
    key.addEventListener('click', handleKeyClick);
    key.addEventListener('keydown', handleKeyKeyboard);
  });
}
