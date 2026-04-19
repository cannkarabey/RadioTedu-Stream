# Focus Tutorial Design

## Goal

Add a first-visit onboarding overlay to the Focus page that feels like soft handwritten annotations on the existing lo-fi scene. It should explain three controls without blocking interaction or turning into a product tour.

## Scope

- Show 3 handwritten notes on first visit only.
- Anchor the notes to the real nature button, pomodoro widget, and crossfader.
- Support desktop and mobile layouts.
- Allow dismissal and later reopening.
- Keep the page calm, warm, and unobtrusive.

## Chosen Approach

Use a dedicated `FocusTutorial` overlay component owned by `App`.

- `App` manages tutorial visibility, dismissal persistence, and refs for the 3 anchor elements.
- The overlay measures those anchors with `getBoundingClientRect()` and positions notes relative to live DOM elements rather than fixed coordinates.
- Notes render in a fixed overlay layer with `pointer-events: none` so the real controls remain interactive.
- The dismiss and reopen controls opt back into interaction.

## Visual Direction

- Small handwritten labels with a warm paper tint and restrained opacity.
- Thin sketch-like SVG arrows with slightly imperfect curves.
- Gentle fade-in with slight upward drift and stagger.
- No modal, no spotlight mask, no heavy page dimming, no corporate tooltip chrome.

## Behavior

- Auto-show only when `localStorage` does not contain a dismissed flag.
- Dismiss with a tiny `Got it` control.
- Reopen with a subtle `?` button.
- Recalculate note positions on mount, resize, and layout changes.
- Clamp note positions on smaller viewports so they stay readable.
- Respect `prefers-reduced-motion`.

## Testing

- Verify first visit shows all 3 labels.
- Verify dismissal hides the overlay and persists across remount.
- Verify the reopen control shows the tutorial again after dismissal.
- Verify underlying components still render and the app builds.
