# Explore a request trace

## Purpose

Choose Anta primitives for the trace surface, zoom, milestone edges, and
inspector. Keep the application's trace coordinates and draft state intact.
The starter contains a working implementation of each interaction.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Migrate this UI to Anta. Preserve its existing behavior.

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
