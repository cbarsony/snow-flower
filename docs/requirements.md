# Snow Flower - Requirements Documentation

**Project**: Guitar-inspired keyboard interface  
**Version**: 1.0  
**Date**: October 23, 2025  
**Status**: Initial requirements

---

## Overview

Snow Flower is a web-based musical keyboard interface that combines concepts from guitar fretboards and piano keyboards. It provides a visual and interactive way to explore musical scales and play notes with a guitar-like tuning system.

---

## Core Concept

### Grid Layout
- **6 × 13 grid** representing:
  - **6 rows**: Corresponding to 6 guitar strings
  - **13 columns**: Open string (column 0) + 12 frets (one octave)
- Visual similarity to a guitar fretboard, but with key differences in tuning and interaction
- **Open string column**: First column (fret 0) has thicker right border and extra gap to distinguish it from fretted notes

### Terminology
- **Key**: A single cell in the 6×12 grid
- **Scale painting**: The visual representation of allowed/disallowed notes using white/black colors

---

## Features

### 1. Scale Visualization (Color Painting)

**Purpose**: Allow users to visually design and understand musical scales

**Behavior**:
- Each Key can be one of two colors:
  - **White**: Note is "in the scale" (allowed note)
  - **Black**: Note is "not in the scale" (disallowed note)
- Similar to piano keyboard coloring (white = natural notes in C major, black = sharps/flats)
- Default state: **All keys start as black** (no scale painted initially)
- **Important**: Color is purely visual—all keys are playable regardless of color

**Interaction**:
- User can click any Key to toggle its color (white ↔ black)
- **Note-based painting**: Clicking a Key changes ALL keys with the same note name
  - Example: Clicking the lowest E (bottom-left) toggles color of ALL E notes across the entire grid
  - This includes E on different strings (same note, different octaves or positions)
  - Allows quick scale painting by selecting which notes are "in" or "out" of the scale
- Visual feedback makes scale patterns immediately recognizable

**Examples**:
- C Major scale: Click C, D, E, F, G, A, B → all instances turn white
- Pentatonic scale: Click specific 5 notes → all instances turn white
- Chromatic scale: Click all 12 notes → entire grid turns white
- Custom/exotic scales: User-defined patterns

### 2. Sound Playback

**Purpose**: Play the musical note associated with each Key

**Playback Characteristics**:
- **All keys are playable** regardless of color (black or white)
- **Sound type**: Short pluck (brief, percussive tone)
- Low latency for immediate response
- Clean, synthesized tone

**Tuning System**: Perfect Fourth (P4) tuning
- **String 1 (lowest)**: E (standard guitar low E)
- **String 2**: A (perfect fourth above E)
- **String 3**: D (perfect fourth above A)
- **String 4**: G (perfect fourth above D)
- **String 5**: C (perfect fourth above G) ⚠️ **Different from standard guitar**
- **String 6 (highest)**: F (perfect fourth above C) ⚠️ **Different from standard guitar**

**Rationale for P4 tuning**:
- Standard guitar tuning has an exception: major third interval between strings 3-4 (G-B)
- P4 tuning eliminates this exception: **constant perfect fourth interval** between all adjacent strings
- Strings 5-6 tuned to C-F instead of standard guitar's B-E

**Pitch mapping**:
- Each column (fret) increases pitch by one semitone
- Column 0 (fret 0): Open string notes (E, A, D, G, C, F)
- Column 12 (fret 12): One octave higher than open strings

### 3. Dual Interaction Modes

**Challenge**: Need two distinct click actions on each Key:
1. **Color toggle**: Change Key color (white ↔ black)
2. **Play sound**: Trigger audio playback of the note

**Solution**: Mode Toggle Button

**Implementation**:
- Single toggle button/switch controls the interaction mode: **"Paint Mode"** vs **"Play Mode"**
- In **Paint Mode**: Clicking a Key toggles its color (and all keys with the same note)
- In **Play Mode**: Clicking a Key plays its sound

**Benefits**:
- Clear, explicit mode indication visible to user
- Works on all devices (desktop, mobile, touch)
- Follows web UI best practices
- Better accessibility (screen reader friendly)
- Mobile-friendly (no reliance on right-click or modifier keys)
- No browser conflicts (no context menu issues)
- Better user experience (explicit state, not hidden)

---

## Technical Constraints

### Technology Stack
- **Vanilla HTML/CSS/JavaScript** (no React or external frameworks)
- **No external libraries** for core functionality
- Modern browser APIs only
- Follows philosophy of simplicity and official web standards (see `philosophy.md`)

### Browser Compatibility
- Modern browsers with ES2022+ support
- Web Audio API support (for sound generation)
- CSS Grid support

---

## User Interface Requirements

### Layout
- 6 × 12 grid clearly visible
- Keys should be large enough to click comfortably
- Visual distinction between rows (strings) and columns (frets)
- Responsive design (works on various screen sizes)
- **Clean, modern grid aesthetic** (not realistic fretboard styling)

### Fretboard Markers (Dots)
- **Position dots** on frets 3, 5, 7, and 9 (columns 4, 6, 8, and 10 due to open string offset)
- Position: Centered between string 3 and string 4 (middle of the fretboard)
- Style: Solid, semi-transparent circles
- Purpose: Visual orientation aid, similar to traditional guitar fretboard markers
- Should not interfere with key clickability

### Visual Feedback
- Clear color distinction (white vs black keys)
- Mode indicator (Paint/Play) highly visible
- Hover states for Keys (indicates clickability)
- Active/pressed state when Key is clicked
- **No note labels on keys** (visual simplicity)
- Fretboard marker dots visible but subtle

### Accessibility
- Keyboard navigation support
- ARIA labels for screen readers (include note names in labels)
- Semantic HTML structure
- Clear visual contrast
- Touch-friendly targets (minimum 44×44px)

---

## Sound Generation

### Requirements
- Each Key plays its corresponding pitch when clicked (in Play Mode)
- **All keys are playable** regardless of their color
- Sound should be immediate (low latency)
- **Short pluck** sound (brief, percussive envelope)
- Clean, synthesized tone
- No external audio files required (use Web Audio API)

### Implementation Approach
- Web Audio API for sound synthesis
- Generate tones programmatically with ADSR envelope for pluck effect
- Calculate frequencies based on:
  - String tuning (E, A, D, G, C, F)
  - Fret position (semitone increments)
  - Standard pitch (A4 = 440 Hz)
- Short attack, quick decay, no sustain (pluck characteristic)

---

## Future Considerations (Not in MVP)

**High-priority future features**:
- **Adjustable base pitch**: Allow user to select the lowest note (instead of fixed E)
  - Examples: D, C#, F, or any note
  - Retunes entire grid relative to new base note
  - P4 tuning intervals remain constant

**Other potential enhancements** (explicitly out of scope for initial version):
- Save/load scale patterns
- Preset scales (Major, Minor, Pentatonic, etc.)
- Chord visualization
- MIDI output
- Audio recording
- Different instrument sounds
- Alternative tuning systems (besides P4, e.g. classic guitar tuning)
- Multiple octaves (extend beyond 12 frets)

**Rationale**: Following MVP philosophy—build core features first, validate with users, then iterate based on real feedback.

---

## Success Criteria

### Functional
- ✅ All 78 keys (6×13) are clickable and visually distinct
- ✅ Open string column (fret 0) is visually distinguished with thicker border and gap
- ✅ Color toggle works reliably in Paint Mode
- ✅ **Clicking one key toggles ALL keys with the same note name**
- ✅ Sound playback works reliably in Play Mode
- ✅ **All keys are playable regardless of color**
- ✅ Correct P4 tuning intervals between all strings
- ✅ Mode toggle is clear and responsive
- ✅ Short pluck sound characteristic

### Technical
- ✅ No external dependencies (vanilla JS/HTML/CSS)
- ✅ Clean, simple codebase (<500 lines for MVP)
- ✅ Works on desktop and mobile browsers
- ✅ Near-zero bugs due to simple architecture

### User Experience
- ✅ Intuitive to use without instructions
- ✅ Fast, responsive interactions
- ✅ Visual feedback for all interactions
- ✅ Pleasant, clear sound quality

---

## Notes

### Perfect Fourth (P4) Tuning Reference

**Standard guitar tuning** (low to high):
- E2 - A2 - D3 - G3 - **B3** - E4
- Interval between strings: P4 - P4 - P4 - **M3** - P4 ⚠️ (exception!)

**Snow Flower P4 tuning** (low to high):
- E2 - A2 - D3 - G3 - **C4** - **F4**
- Interval between strings: P4 - P4 - P4 - P4 - P4 ✅ (consistent!)

**Why P4 tuning**:
- Eliminates the "exception" in standard guitar tuning
- More mathematically consistent
- Easier to visualize intervals and patterns
- Preferred by some jazz and experimental guitarists

---

---

## Previous Version Reference

**GitHub**: https://cbarsony.github.io/twelve/  
**Screenshot**: `docs/screenshot-previous-version.png`

**What was working in previous version**:
- ✅ 6×12 grid layout with P4 tuning logic
- ✅ Note-based color toggling (click toggles all instances)
- ✅ Fretboard marker dots (3, 5, 7, 9)
- ✅ Clean vanilla JS/CSS implementation
- ✅ White/black visual scheme

**What's new in Snow Flower**:
- 🆕 **Sound playback** with Web Audio API
- 🆕 **Mode toggle** (Paint vs Play modes)
- 🆕 **Different default state** (all black instead of pre-painted scale)
- 🆕 **Improved code structure** (following philosophy.md principles)

**Important Note on Code Quality**:
- ⚠️ **Do NOT follow the coding style of the previous version**
- Previous version was a quick, experimental implementation with some messy patterns
- New version must follow best practices outlined in `philosophy.md`:
  - Small, focused, well-organized files
  - Clear separation of concerns
  - Proper JSDoc annotations
  - Semantic naming and structure
  - Self-documenting code
  - No DOM manipulation patterns like repeated `remove()` and `redraw()`
  - Clean event handling and state management

---

**Version History**:
- v1.0 (Oct 23, 2025): Initial requirements based on project concept and previous version

**Next Steps**:
1. ✅ Review and validate requirements
2. ✅ Reference previous version implementation
3. Create initial HTML/CSS/JS structure
4. Port and improve grid layout from previous version
5. Add mode toggle functionality
6. Implement Web Audio API sound generation
7. Test and iterate
