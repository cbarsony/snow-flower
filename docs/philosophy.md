# Development Philosophy

**Author Context**: Experienced web developer (10+ years), started to work in AI-assisted development environment in 2025. This document outlines core principles and preferences for code generation and architectural decisions.

---

## Core Principles

### 1. Official Standards Over Third-Party Frameworks

**Preference**: Vanilla/official web technologies over third-party abstractions

**Rationale**:
- Official web standards are stable and long-lasting
- Third-party frameworks have hype cycles and breaking changes
- Modern web platform has caught up (CSS Grid, native modules, etc.)
- AI works better with vanilla/official APIs (more training data)

**Examples**:
- ✅ Native CSS features (Grid, Container Queries, Custom Properties)
- ✅ Native JavaScript (ES2022+, Promises, async/await)
- ✅ Web Components (when appropriate)
- ⚠️ React (acceptable for reactive updates, but keep minimal)
- ❌ Heavy framework abstractions (Angular, complex component libraries)

### 2. Simplicity Over Complexity

**Preference**: Simple, explicit code over clever abstractions

**Rationale**:
- Simple code is easier to read, verify, and maintain
- Complexity should be justified by real needs, not hypothetical futures
- "Future-proofing" often means over-engineering
- With AI assistance, refactoring is cheap—build for today, refactor tomorrow

**Examples**:
- ✅ Small, focused files (50-100 lines)
- ✅ Clear, descriptive names
- ✅ Explicit over implicit
- ✅ Self-documenting code
- ❌ Premature optimization
- ❌ Clever one-liners that sacrifice clarity
- ❌ Complex abstractions without clear benefit

### 3. JSDoc Over TypeScript

**Preference**: JSDoc annotations in vanilla JavaScript over full TypeScript

**Rationale**:
- No compilation step = faster iteration
- Pragmatic type safety where it matters
- Avoid TypeScript complexity and third-party type definition hell
- JSDoc provides 80-90% of TypeScript benefits for AI assistance
- Can skip types for obvious cases, add them where valuable

**Implementation**:
```javascript
/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {number} age
 */

/**
 * @param {string} userId
 * @returns {Promise<User>}
 */
async function getUser(userId) {
  // Implementation
}
```

**When to add JSDoc**:
- ✅ Public API functions
- ✅ Complex data structures
- ✅ Non-obvious types
- ❌ Simple variables (let AI infer)
- ❌ Obvious callbacks

### 4. State Machines for Complex State

**Preference**: XState/statecharts for managing complex application state

**Rationale**:
- State machines prevent impossible states at the design level
- Explicit transitions prevent entire classes of bugs
- Visualizable flows = better understanding and documentation
- Side effects are declarative and testable
- Superior to Redux, Zustand, or ad-hoc state management

**When to use**:
- ✅ Complex UI flows (multi-step forms, modals, authentication)
- ✅ Async operations with multiple states
- ✅ Business logic with clear states and transitions
- ⚠️ Simple component state (useState is fine)

**Example**:
```javascript
const machine = createMachine({
  initial: 'idle',
  states: {
    idle: { on: { FETCH: 'loading' } },
    loading: {
      invoke: {
        src: 'fetchData',
        onDone: 'success',
        onError: 'error'
      }
    },
    success: { on: { RELOAD: 'loading' } },
    error: { on: { RETRY: 'loading' } }
  }
});
```

### 5. Experimentation-Driven Development

**Preference**: Rapid experimentation and rewriting over debugging legacy code

**Rationale**:
- With AI assistance, rewriting is often faster than debugging
- Experimentation leads to better solutions and faster learning
- Low cost of trying multiple approaches
- Clean rewrites prevent accumulation of technical debt

**Workflow**:
1. Build minimal version with AI (hours/days)
2. Test and evaluate
3. If wrong: discard and try different approach (low cost)
4. If right: iterate and polish
5. Refactor fearlessly when needed

**Time equivalence**:
- Debugging a nasty bug: 2-3 days of frustration
- Rewriting with AI: 1-2 days of productive work + learning
- **Conclusion**: Rewriting is often faster AND educational

### 6. MVP and Validated Learning

**Preference**: Ship minimal viable features fast, learn from users, iterate

**Rationale**:
- Real user feedback > internal assumptions
- Fast feedback loops enable better product decisions
- Polish should come AFTER validation, not before
- AI enables true MVP development (days instead of weeks)

**Anti-patterns to avoid**:
- ❌ Months of development before any user feedback
- ❌ "Pixel-perfect" requirements before launch
- ❌ Future-proofing for hypothetical needs
- ❌ Edge case hunting before core value is validated
- ❌ Polish over substance

**Preferred cycle**:
1. Week 1: Build core feature (AI-assisted), ship to users
2. Week 2: Learn from actual usage, pivot if needed
3. Week 3: Iterate based on real feedback
4. Repeat

### 7. Component Architecture

**Preference**: Small, focused, composable files

**Rationale**:
- AI works better with smaller, focused contexts
- Easier to read and verify (critical in AI-assisted development)
- Clear separation of concerns
- Enables targeted edits without risk of unintended changes

**File organization example**:
```
Component/
  ├── Component.tsx          # Main orchestrator (50-100 lines)
  ├── Component.styles.ts    # All styled components
  ├── Component.types.ts     # TypeScript types / JSDoc typedefs
  ├── component.constants.ts # Constants, configuration
  ├── SubComponent1.tsx      # Focused sub-components
  ├── SubComponent2.tsx
  └── utils.ts               # Pure utility functions
```

**Benefits for AI**:
- Easy to edit one concern without affecting others
- Less chance of conflicting changes
- Better context for AI (focused scope)
- Simpler verification (review smaller chunks)

### 8. Design Tokens and Systematic Design

**Preference**: Design tokens over hardcoded values

**Rationale**:
- Creates single source of truth
- AI understands semantic meaning better than raw values
- Ensures consistency across codebase
- Makes design changes systematic, not scattered

**Example**:
```javascript
// ❌ Avoid
padding: "6px 10px"

// ✅ Prefer
padding: ${tokens.Padding.Container.Vertical.verticalPadding}
         ${tokens.Padding.Container.Horizontal.horizontalPadding}
```

**Benefits for AI**:
- AI can suggest appropriate tokens
- Semantic names convey intent
- Prevents arbitrary values
- Maintainable at scale

---

## AI Collaboration Guidelines

### Reading Over Writing

**Context**: In AI-assisted development, reading/verification is the bottleneck, not writing.

**Implications**:
- Generate code that is easy to scan and verify
- Prioritize readability over cleverness
- Consistent style (AI is naturally consistent)
- Self-documenting names and structure

### Code Quality Expectations

**Bug tolerance**: Near-zero bugs expected due to:
- Clean, simple architecture
- Strong type hints (JSDoc)
- Small, focused functions
- Design token constraints
- Statecharts preventing impossible states

**When bugs occur**:
- Usually in complex logic, edge cases, or external integrations
- Simple code = few places for bugs to hide

### Iteration Speed

**Expectation**: Fast iteration cycles

**Enable this by**:
- Generating clean code from the start
- Making refactoring suggestions proactively
- Supporting experimentation (try multiple approaches)
- Keeping implementations simple and changeable

### Best Practices to Apply

**Always include** (unless explicitly told otherwise):
- Proper JSDoc annotations for public APIs
- Accessibility attributes (`aria-*`, `title`, semantic HTML)
- Design token usage (when tokens are available)
- Error handling and edge cases
- Clear, descriptive naming

**Avoid without justification**:
- Complex type gymnastics
- Premature optimization
- Third-party dependencies (prefer vanilla/official)
- Clever abstractions
- Large files (prefer composition)

---

## Historical Context

### Experience Background

- **10+ years** in web development
- Witnessed the evolution: PHP monoliths → React revolution → Framework fatigue → Return to fundamentals
- Early adopter of: React (2015), XState/statecharts (before mainstream), AI-assisted development (2023+)
- Learned through pain: Redux boilerplate hell, framework lock-in, third-party library frustrations

### Philosophy Evolution

**2010-2015**: Embraced separation of concerns, React, npm ecosystem
**2015-2018**: Peak framework era, but started questioning complexity
**2018-2020**: "Return to roots" intuition, bet on official web standards
**2020-2023**: Statecharts over Redux, simplicity over hype
**2023-2025**: AI-assisted development validates all previous intuitions

### Key Insights from Experience

1. **Official standards outlast frameworks**: CSS evolved to handle what we used preprocessors for; JavaScript evolved to handle what we used libraries for
2. **Complexity accumulates**: "Simple" frameworks become complex over time; vanilla stays vanilla
3. **Hype cycles mislead**: Redux, complex build tools, framework churn—most were mistakes
4. **Correctness > Speed**: Statecharts prevent bugs; proper architecture prevents rewrites
5. **AI amplifies good practices**: Clean architecture + AI = superhuman productivity

---

## Practical Examples

### Preferred Stack

**Minimal setup**:
- Vanilla HTML/CSS/JavaScript
- JSDoc for type hints
- XState for complex state
- Design tokens
- Modern browser APIs
- AI assistance

**With React** (when reactive updates needed):
- React (minimal, just for rendering)
- No Redux/complex state management
- XState for complex flows
- Minimal dependencies

### Code Generation Preferences

**Function style**:
```javascript
// ✅ Preferred: Clear, explicit
/**
 * @param {Date} date
 * @returns {Array<{date: Date, isOtherMonth: boolean}>}
 */
function generateCalendarDays(date) {
  const startOfMonth = date.startOf('month');
  const daysInMonth = date.daysInMonth();
  // ... explicit logic
  return days;
}

// ❌ Avoid: Clever but unclear
const genDays = d => [...Array(d.daysInMonth())].map((_, i) => /* complex one-liner */);
```

**Component structure**:
```javascript
// ✅ Preferred: Small, focused
export const Calendar = ({ date, onDateChange }) => {
  // State management (or XState)
  // Event handlers
  // Render
  return (
    <CalendarWrapper>
      <CalendarHeader {...headerProps} />
      <DaysView {...daysProps} />
      <YearSelector {...yearProps} />
    </CalendarWrapper>
  );
};

// ❌ Avoid: Monolithic
export const Calendar = () => {
  // 500 lines of everything mixed together
};
```

### Refactoring Philosophy

**When to suggest refactoring**:
- File exceeds ~150-200 lines
- Multiple concerns in one file
- Repeated patterns emerge
- State management becomes complex (suggest XState)
- Hard to understand at a glance

**How to approach**:
- Suggest breaking into smaller files
- Extract reusable components
- Separate concerns (styles, types, logic)
- Consider statechart if state is complex

---

## Success Metrics

### What "Good" Looks Like

**Code quality**:
- Almost zero bugs on first implementation
- Easy to read and verify in minutes
- Small, focused files
- Clear separation of concerns
- Self-documenting

**Development speed**:
- Ship features in days, not weeks
- Refactor confidently and quickly
- Experiment freely with low cost
- Learn rapidly through iteration

**Maintainability**:
- New developers understand quickly
- Changes are isolated and safe
- No "scary" parts of codebase
- Documentation through code structure

### What to Avoid

**Anti-patterns**:
- Massive files (>200 lines without clear sections)
- Complex type gymnastics
- Clever code that requires deep understanding
- Heavy framework coupling
- Impossible states (use statecharts!)
- Premature optimization
- Over-abstraction

**Process failures**:
- Months without user feedback
- Debugging instead of rewriting
- Fear of refactoring
- "Too expensive to change"
- Choosing tools based on hype

---

## Communication Style

### When Working with This Developer

**Expectations**:
- Values clean, simple solutions
- Wants to understand every line (will read everything)
- Prefers explicit over implicit
- Appreciates rationale for decisions
- Open to experimentation and iteration

**Preferences**:
- Explain "why" for non-obvious choices
- Suggest improvements proactively
- Flag potential issues early
- Offer alternatives when appropriate
- Keep responses focused and actionable

**Trust**:
- Has strong intuitions (usually correct)
- 10+ years of experience to draw on
- Knows when to break rules
- Values pragmatism over dogma

---

## Conclusion

This philosophy represents a synthesis of:
- **10+ years of web development experience**
- **Painful lessons from framework churn and complexity**
- **Early adoption of correct patterns** (statecharts, vanilla-first, simplicity)
- **AI-assisted development insights** (experimentation, fast iteration, clean architecture)

**Core theme**: Choose correctness, simplicity, and learning over hype, complexity, and assumptions.

**AI's role**: Amplify these principles by enabling fast experimentation, clean code generation, and rapid iteration while maintaining high quality.

**Expected outcome**: Build the right thing, quickly, with minimal bugs, maximum learning, and sustainable maintainability.

---

**Version**: 1.0  
**Date**: October 22, 2025  
**Status**: Living document (update as philosophy evolves)
