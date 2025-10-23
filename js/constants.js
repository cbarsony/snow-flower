/**
 * Snow Flower - Constants
 * All application constants in one place
 */

// ============================================
// Grid Configuration
// ============================================

export const STRINGS = 6;
export const FRETS = 13; // 0 (open string) + 12 frets = 13 positions
export const FRETBOARD_DOTS = [4, 6, 8, 10]; // Frets 3,5,7,9 are columns 4,6,8,10 (shifted by open string)

// ============================================
// Modes
// ============================================

export const MODE_PAINT = 'paint';
export const MODE_PLAY = 'play';

// ============================================
// Music Theory
// ============================================

// Note names for accessibility and display
export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

// Base notes for each string in P4 tuning (E, A, D, G, C, F)
// Values are semitones from C: E=4, A=9, D=2, G=7, C=0, F=5
export const STRING_BASE_NOTES = [4, 9, 2, 7, 0, 5]; // String 1 to 6 (bottom to top)

// ============================================
// Audio Configuration
// ============================================

// Reference frequencies
export const E2_FREQUENCY = 82.41; // Lowest string (E2) in Hz
export const PERFECT_FOURTH_SEMITONES = 5; // Interval between strings

// ADSR Envelope settings for pluck sound
export const ATTACK_TIME = 0.005; // 5ms - very quick attack
export const DECAY_TIME = 0.3; // 300ms - quick decay for pluck characteristic
export const SUSTAIN_LEVEL = 0; // No sustain - sound dies out
export const RELEASE_TIME = 0.1; // 100ms - quick release
export const PLUCK_VOLUME = 0.3; // Peak volume for pluck

// Visual feedback duration
export const PLAYING_FLASH_DURATION = 150; // milliseconds
