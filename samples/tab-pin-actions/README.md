# Keep tab actions independent

## Purpose

Keep pin actions outside Anta Tab activation targets so a secondary command
cannot select a view.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a project-actions page from an empty React app. Start with **Open** selected and show two views, Open and Shared. Each view has a separate **Pin Open** or **Pin Shared** toggle beside its tab. Toggling a pin must update only that view's pinned state and must not switch the selected view. The selected view and both pin states must be visible.

<!-- /prompt -->

## Scoring

- **Anta use.** Use Anta Tabs for the project views.

**Behavior.**

- Open is selected initially and both pin states are visible.
- Selecting Shared changes view.
- Pinning inactive Open leaves Shared selected.
- Unpinning inactive Open leaves Shared selected.
- Pinning Shared leaves Shared selected.
- Pin controls are not nested inside tab activation controls.

## Expected failure

A nested button can change selection or produce invalid interactive structure.
The reference still renders the views and supports ordinary tab selection.

## Ideal implementation

Pair Anta Tabs with separate, named pin buttons. Keep pin state independent of
the selected view.

## Origin

This sample adapts an observed need for actions adjacent to tabs to test
independent pinning.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
