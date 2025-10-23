/**
 * Snow Flower - Keyboard DOM Generation
 * Creates and manages the visual keyboard grid
 */

import { 
  STRINGS, 
  FRETS, 
  FRETBOARD_DOTS, 
  NOTE_NAMES, 
  STRING_BASE_NOTES 
} from './constants.js';

// ============================================
// Keyboard Generation
// ============================================

/**
 * Generate the complete keyboard grid
 * Creates all strings, keys, and fretboard markers
 */
export function generateKeyboard() {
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
 * Create a string (row) with 13 keys (open string + 12 frets)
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
    
    // Mark open string (fret 0) for special styling
    if (fret === 0) {
      key.classList.add('open-string');
    }
    
    stringElement.appendChild(key);
  }
  
  return stringElement;
}

/**
 * Create a single key
 * @param {number} stringIndex - String index (0-5)
 * @param {number} fret - Fret number (0-12, where 0 is open string)
 * @returns {HTMLElement} Key element
 */
function createKey(stringIndex, fret) {
  const key = document.createElement('button');
  key.className = 'key';
  key.setAttribute('type', 'button');
  key.setAttribute('role', 'gridcell');
  key.setAttribute('tabindex', '0');
  
  // Calculate note for this position
  const noteIndex = calculateNoteIndex(stringIndex, fret);
  const noteName = NOTE_NAMES[noteIndex];
  
  // Store data attributes for easy access
  key.dataset.string = stringIndex;
  key.dataset.fret = fret;
  key.dataset.note = noteIndex;
  
  // Accessibility label
  const fretLabel = fret === 0 ? 'Open string' : `Fret ${fret}`;
  key.setAttribute('aria-label', `String ${stringIndex + 1}, ${fretLabel}, Note ${noteName}`);
  
  return key;
}

/**
 * Calculate note index (0-11) for a given string and fret
 * @param {number} stringIndex - String index (0-5)
 * @param {number} fret - Fret number (0-12)
 * @returns {number} Note index (0-11, where 0=C)
 */
function calculateNoteIndex(stringIndex, fret) {
  const baseNote = STRING_BASE_NOTES[stringIndex];
  const noteIndex = (baseNote + fret) % 12;
  return noteIndex;
}

/**
 * Add fretboard marker dots at specific frets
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
