/**
 * Snow Flower - Main Entry Point
 * Guitar-inspired keyboard interface with Perfect Fourth tuning
 * 
 * Module Structure:
 * - constants.js: All configuration constants
 * - state.js: Application state and mode management
 * - audio.js: Web Audio API and sound generation
 * - keyboard.js: DOM generation for the grid
 * - scale.js: Scale painting logic
 * - events.js: Event handlers and user interaction
 */

import { generateKeyboard } from './keyboard.js';
import { setupEventListeners } from './events.js';
import { initModeUI } from './state.js';

// ============================================
// Application Initialization
// ============================================

/**
 * Initialize the Snow Flower application
 * Called once when DOM is ready
 */
function init() {
  // 1. Generate the keyboard grid
  generateKeyboard();
  
  // 2. Setup event listeners
  setupEventListeners();
  
  // 3. Initialize mode UI
  initModeUI();
}

// ============================================
// Entry Point
// ============================================

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
