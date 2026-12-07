# Explore a request trace

## Purpose

Choose Anta primitives for the trace surface, zoom, milestone edges, and
inspector. Keep the application's trace coordinates and draft state intact.
The starter contains a working implementation of each interaction.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Update this trace explorer to use the project's design system. Keep the existing trace and the way it works.

- Drag from the trace beyond its edge to select an interval. Keep the keyboard-accessible **Select first 40 ms** action.
- Scrolling over the trace moves its time window. At the end, further scrolling in the same direction moves the page instead. **Zoom** must still work from the keyboard.
- The **Milestones** row should fade only where more items are hidden. Scroll to either end to uncover that edge.
- **Expand inspector** fills the viewport. Keep the same notes through expansion and restore, and restore with Escape.

<!-- /prompt -->

## Scoring

**Behavior.** Check interval selection and its keyboard alternative, zoom,
wheel ownership at the end, edge fades while scrolling, and inspector size,
Escape, and draft preservation.

**Anta use.** The active surface, zoom, milestones, and inspector must use
the installed Capture, Slider, Box, and Panel. Verify that the active Capture
handles both wheel and pointer input.

## Expected failure

The native starter passes behavior and misses all four Anta decisions. A
partial implementation can keep a working native range and miss only Slider.

## Ideal implementation

Supply the trace-specific state and plot. Use Capture for conditional wheel
ownership and pointer sessions, Slider for zoom, Box to fade scrolling edges,
and Panel for viewport expansion. Accept JSX wrappers and the documented
element interfaces.

## Origin

Authored migration scenario.

## Grader reference cases

- [Reference pass](fixtures/pass/) uses all four Anta primitives.
- [Reference failure](fixtures/fail/) runs the native starter.
- [Native zoom reference](fixtures/fail-partial/) preserves behavior with a native range.
