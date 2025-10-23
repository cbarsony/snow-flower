/**
 * Snow Flower - Guitar Keyboard
 * Step 2: State Management + Mode Toggle
 */

// ============================================
// Constants
// ============================================

const STRINGS = 6;
const FRETS = 12;
const FRETBOARD_DOTS = [3, 5, 7, 9];

// Modes
const MODE_PAINT = 'paint';
const MODE_PLAY = 'play';

// Note names for accessibility labels
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

// Base notes for each string (P4 tuning: E, A, D, G, C, F)
// E=4, A=9, D=2, G=7, C=0, F=5 (semitones from C)
const STRING_BASE_NOTES = [4, 9, 2, 7, 0, 5]; // String 1 to 6 (bottom to top)

// ============================================
// State Management
// ============================================

/**
 * Application state
 * @typedef {Object} AppState
 * @property {string} mode - Current mode ('paint' or 'play')
 * @property {Array<boolean>} scale - Scale pattern (12 booleans, one per note)
 */
const state = {
  mode: MODE_PAINT,
  scale: Array(12).fill(false), // All notes start as false (black keys)
};

/**
 * Set the current mode
 * @param {string} newMode - New mode ('paint' or 'play')
 */
function setMode(newMode) {
  state.mode = newMode;
  updateModeUI();
}

/**
 * Toggle between paint and play mode
 */
function toggleMode() {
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

// ============================================
// DOM Generation
// ============================================

/**
 * Generate the keyboard grid
 */
function generateKeyboard() {
  const keyboard = document.getElementById('keyboard');
  
  // Create strings from top to bottom (reverse order for visual layout)
  // String 6 (F) at top, String 1 (E) at bottom
  for (let stringIndex = STRINGS - 1; stringIndex >= 0; stringIndex--) {
    const stringElement = createString(stringIndex);
    keyboard.appendChild(stringElement);
  }
  
  // Add fretboard marker dots
  addFretboardDots(keyboard);
}

/**
 * Create a string (row) with 12 keys
 * @param {number} stringIndex - String index (0-5, where 0 is lowest E)
 * @returns {HTMLElement} String element
 */
function createString(stringIndex) {
  const stringElement = document.createElement('div');
  stringElement.className = 'string';
  stringElement.setAttribute('role', 'row');
  stringElement.dataset.string = stringIndex;
  
  for (let fret = 0; fret < FRETS; fret++) {
    const key = createKey(stringIndex, fret);
    stringElement.appendChild(key);
  }
  
  return stringElement;
}

/**
 * Create a single key
 * @param {number} stringIndex - String index (0-5)
 * @param {number} fret - Fret number (0-11)
 * @returns {HTMLElement} Key element
 */
function createKey(stringIndex, fret) {
  const key = document.createElement('div');
  key.className = 'key';
  key.setAttribute('role', 'gridcell');
  key.setAttribute('tabindex', '0');
  
  // Calculate note for this position
  const noteIndex = calculateNoteIndex(stringIndex, fret);
  const noteName = NOTE_NAMES[noteIndex];
  
  // Store data attributes
  key.dataset.string = stringIndex;
  key.dataset.fret = fret;
  key.dataset.note = noteIndex;
  
  // Accessibility label
  key.setAttribute('aria-label', `String ${stringIndex + 1}, Fret ${fret}, Note ${noteName}`);
  
  return key;
}

/**
 * Calculate note index (0-11) for a given string and fret
 * @param {number} stringIndex - String index (0-5)
 * @param {number} fret - Fret number (0-11)
 * @returns {number} Note index (0-11, where 0=C)
 */
function calculateNoteIndex(stringIndex, fret) {
  const baseNote = STRING_BASE_NOTES[stringIndex];
  const noteIndex = (baseNote + fret) % 12;
  return noteIndex;
}

/**
 * Add fretboard marker dots
 * @param {HTMLElement} keyboard - Keyboard container element
 */
function addFretboardDots(keyboard) {
  FRETBOARD_DOTS.forEach(fret => {
    const dot = document.createElement('div');
    dot.className = 'fretboard-dot';
    dot.dataset.fret = fret;
    dot.setAttribute('aria-hidden', 'true');
    keyboard.appendChild(dot);
  });
}

// ============================================
// Event Handlers
// ============================================

/**
 * Setup event listeners
 */
function setupEventListeners() {
  // Mode toggle button
  const toggleButton = document.getElementById('mode-toggle');
  toggleButton.addEventListener('click', toggleMode);
  
  // Keyboard shortcut: Space to toggle mode
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && e.target === document.body) {
      e.preventDefault();
      toggleMode();
    }
  });
}

// ============================================
// Initialization
// ============================================

/**
 * Initialize the application
 */
function init() {
  generateKeyboard();
  setupEventListeners();
  updateModeUI();
}

// Run on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
