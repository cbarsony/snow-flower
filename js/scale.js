/**
 * Snow Flower - Scale Management
 * Handles scale painting and color toggling
 */

import { state } from './state.js';

// ============================================
// Scale Operations
// ============================================

/**
 * Toggle a note in the scale (affects all keys with the same note)
 * @param {number} noteIndex - Note index (0-11)
 */
export function toggleNote(noteIndex) {
  state.scale[noteIndex] = !state.scale[noteIndex];
  updateKeyColors();
}

/**
 * Update all key colors based on current scale state
 * Adds or removes 'selected' class to make keys white or black
 */
export function updateKeyColors() {
  const allKeys = document.querySelectorAll('.key');
  
  allKeys.forEach(key => {
    const noteIndex = parseInt(key.dataset.note, 10);
    const isSelected = state.scale[noteIndex];
    
    if (isSelected) {
      key.classList.add('selected');
    } else {
      key.classList.remove('selected');
    }
  });
}

/**
 * Reset all notes in the scale to black
 */
export function resetScale() {
  state.scale.fill(false);
  updateKeyColors();
}
