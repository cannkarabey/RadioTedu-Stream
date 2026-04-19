# Focus Tutorial Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add a subtle handwritten first-visit tutorial overlay to the Focus page for nature sounds, pomodoro, and the music/nature mixer.

**Architecture:** `App` will own tutorial state and anchor refs, while a new `FocusTutorial` component will measure live DOM nodes and render warm handwritten notes plus sketch arrows in a non-blocking overlay layer. Styling will live in `src/styles.css`, and behavior will be covered with focused component tests.

**Tech Stack:** React 18, Vite, Vitest, Testing Library, CSS

---

### Task 1: Add tutorial behavior tests first

**Files:**
- Create: `src/__tests__/AppTutorial.test.jsx`
- Modify: `src/__tests__/setup.js`

**Step 1: Write the failing test**

- Add tests for:
  - first visit shows `add nature sounds`, `set pomodoro here`, and `adjust music / nature`
  - dismissing with `Got it` hides the overlay and persists through remount
  - the reopen `?` control restores the tutorial after dismissal

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/__tests__/AppTutorial.test.jsx`

Expected: FAIL because the tutorial UI does not exist yet.

**Step 3: Prepare test environment**

- Extend `setup.js` with any missing browser API mocks needed by `App` rendering, such as `matchMedia`, `ResizeObserver`, and media methods if the test exposes gaps.

**Step 4: Run test to verify the failure is the expected one**

Run: `npm test -- --run src/__tests__/AppTutorial.test.jsx`

Expected: FAIL on missing tutorial labels or controls, not test-environment errors.

### Task 2: Implement the tutorial overlay with live anchors

**Files:**
- Create: `src/components/FocusTutorial.jsx`
- Modify: `src/App.jsx`

**Step 1: Add anchor refs in `App`**

- Add refs for:
  - nature button
  - crossfader wrapper
  - pomodoro wrapper
- Add tutorial state:
  - dismissed flag key in `localStorage`
  - visible state derived from first visit
  - reopen handler

**Step 2: Implement `FocusTutorial`**

- Measure anchor rectangles.
- Compute note positions for desktop and mobile with viewport clamping.
- Render 3 note cards, 3 SVG arrows, a `Got it` button, and a subtle `?` reopen button.
- Keep overlay pointer-safe so controls under it remain usable.

**Step 3: Wire the component into `App`**

- Pass refs and visibility props.
- Wrap crossfader and pomodoro instances in anchor containers so both desktop and mobile layouts can be measured safely.

**Step 4: Run tutorial tests**

Run: `npm test -- --run src/__tests__/AppTutorial.test.jsx`

Expected: PASS.

### Task 3: Add handwritten styling and responsive behavior

**Files:**
- Modify: `src/styles.css`

**Step 1: Add tutorial overlay styles**

- Add note paper styling, handwritten font stack, arrow styling, fade-in timing, stagger hooks, and responsive adjustments.
- Keep colors warm and low contrast.
- Add `prefers-reduced-motion` handling.

**Step 2: Refine layout safety**

- Make sure notes stay readable on mobile without covering controls more than necessary.
- Keep the reopen button subtle and accessible.

**Step 3: Run tutorial tests again**

Run: `npm test -- --run src/__tests__/AppTutorial.test.jsx`

Expected: PASS.

### Task 4: Verify the existing app still works

**Files:**
- Modify only if verification finds a regression

**Step 1: Run targeted tests**

Run: `npm test -- --run src/__tests__/AppTutorial.test.jsx src/__tests__/Pomodoro.test.jsx src/__tests__/Crossfader.test.jsx`

Expected: PASS.

**Step 2: Run the production build**

Run: `npm run build`

Expected: build completes with exit code 0.

**Step 3: Run a browser check**

- Start the app locally.
- Confirm:
  - first visit shows all 3 notes at once
  - `Got it` dismisses smoothly
  - `?` reopens
  - nature button, pomodoro, and crossfader remain interactive
  - mobile layout still reads clearly

**Step 4: Document any gaps**

- If the browser pass reveals overlap or selector issues, adjust the note placement logic and rerun the affected verification commands.
