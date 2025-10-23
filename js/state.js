/**
 * Snow Flower - State Management
 * Centralized application state and mode management
 */

import { MODE_PAINT, MODE_PLAY } from './constants.js';

// ============================================
// Application State
// ============================================

/**
 * Application state
 * @typedef {Object} AppState
 * @property {string} mode - Current mode ('paint' or 'play')
 * @property {Array<boolean>} scale - Scale pattern (12 booleans, one per note)
 * @property {AudioContext|null} audioContext - Web Audio API context
 */
export const state = {
  mode: MODE_PAINT,
  scale: Array(12).fill(false), // All notes start as false (black keys)
  audioContext: null, // Will be initialized on first user interaction
};

// ============================================
// Mode Management
// ============================================

/**
 * Set the current mode
 * @param {string} newMode - New mode ('paint' or 'play')
 */
export function setMode(newMode) {
  state.mode = newMode;
  updateModeUI();
}

/**
 * Toggle between paint and play mode
 */
export function toggleMode() {
  const newMode = state.mode === MODE_PAINT ? MODE_PLAY : MODE_PAINT;
  setMode(newMode);
}

/**
 * Update UI to reflect current mode
 */
function updateModeUI() {
  const toggleButton = document.getElementById('mode-toggle');
  const isPaintMode = state.mode === MODE_PAINT;
  
  toggleButton.setAttribute('aria-pressed', isPaintMode ? 'false' : 'true');
  toggleButton.setAttribute('aria-label', 
    `Current mode: ${state.mode}. Click to switch to ${isPaintMode ? 'play' : 'paint'} mode`
  );
  
  // Visual feedback on keyboard
  const keyboard = document.getElementById('keyboard');
  keyboard.dataset.mode = state.mode;
}

/**
 * Initialize mode UI on page load
 */
export function initModeUI() {
  updateModeUI();
}
