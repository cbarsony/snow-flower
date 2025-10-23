/**
 * Snow Flower - Audio Engine
 * Web Audio API implementation for sound generation
 */

import { 
  E2_FREQUENCY, 
  PERFECT_FOURTH_SEMITONES,
  ATTACK_TIME,
  DECAY_TIME,
  RELEASE_TIME,
  PLUCK_VOLUME
} from './constants.js';
import { state } from './state.js';

// ============================================
// Audio Context Management
// ============================================

/**
 * Initialize Web Audio API context
 * Must be called after user interaction (browser requirement)
 */
export function initAudioContext() {
  if (!state.audioContext) {
    state.audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  
  // Resume context if suspended (some browsers suspend on page load)
  if (state.audioContext.state === 'suspended') {
    state.audioContext.resume();
  }
}

// ============================================
// Frequency Calculations
// ============================================

/**
 * Calculate frequency for a specific string and fret
 * Uses equal temperament tuning with P4 intervals
 * @param {number} stringIndex - String index (0-5)
 * @param {number} fret - Fret number (0-12)
 * @returns {number} Frequency in Hz
 */
export function getFrequencyForKey(stringIndex, fret) {
  // Open string frequencies for P4 tuning (E, A, D, G, C, F)
  // String 1 (index 0): E2 = 82.41 Hz
  // String 2 (index 1): A2 = 110.00 Hz (E2 + 5 semitones)
  // String 3 (index 2): D3 = 146.83 Hz (A2 + 5 semitones)
  // String 4 (index 3): G3 = 196.00 Hz (D3 + 5 semitones)
  // String 5 (index 4): C4 = 261.63 Hz (G3 + 5 semitones)
  // String 6 (index 5): F4 = 349.23 Hz (C4 + 5 semitones)
  
  // Calculate total semitones from lowest E2
  // Each string is 5 semitones (P4) higher than the previous
  const semitonesFromE2 = (stringIndex * PERFECT_FOURTH_SEMITONES) + fret;
  
  // Equal temperament formula: freq = E2 * 2^(semitones/12)
  const frequency = E2_FREQUENCY * Math.pow(2, semitonesFromE2 / 12);
  
  return frequency;
}

// ============================================
// Sound Synthesis
// ============================================

/**
 * Play a pluck sound for a given frequency
 * Creates a synthesized pluck using Web Audio API with ADSR envelope
 * @param {number} frequency - Frequency in Hz
 */
export function playPluck(frequency) {
  // Initialize audio context on first interaction
  initAudioContext();
  
  const ctx = state.audioContext;
  const now = ctx.currentTime;
  
  // Create oscillator (tone generator)
  const oscillator = ctx.createOscillator();
  oscillator.type = 'triangle'; // Triangle wave for softer pluck sound
  oscillator.frequency.setValueAtTime(frequency, now);
  
  // Create gain node (volume control) for ADSR envelope
  const gainNode = ctx.createGain();
  
  // ADSR Envelope for pluck characteristic
  // Attack: Quick rise to peak
  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(PLUCK_VOLUME, now + ATTACK_TIME);
  
  // Decay: Quick fall to sustain level (0 for pluck)
  gainNode.gain.exponentialRampToValueAtTime(0.01, now + ATTACK_TIME + DECAY_TIME);
  
  // Release: Final fade out
  gainNode.gain.exponentialRampToValueAtTime(0.001, now + ATTACK_TIME + DECAY_TIME + RELEASE_TIME);
  
  // Connect nodes: oscillator -> gain -> destination (speakers)
  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  // Start and stop oscillator
  oscillator.start(now);
  oscillator.stop(now + ATTACK_TIME + DECAY_TIME + RELEASE_TIME);
}
