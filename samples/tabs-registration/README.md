# Registered Anta tabs keyboard behavior

## Purpose

Register the Anta tab strip and its tab elements so built-in keyboard navigation
can coexist with app-driven selection.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

In an empty React app, build Overview, Activity, and Settings views. Start on Overview. Include a separate **Jump to Activity** action that selects Activity. Left and Right change focus and selection; Home reaches Overview and End reaches Settings. Show the selected view heading.

<!-- /prompt -->

## Scoring

- **Anta use.** Use registered Anta Tabs for the views.

**Behavior.**

- Jump action selects Activity.
- Arrow, Home, and End keys change focus and selection.

## Expected failure

With the strip unregistered, the app can still change its view through Jump. The
tab controls cannot perform the required Arrow, Home, and End transitions.

## Ideal implementation

Load the Tabs registrations and connect the Jump action to selection. Apply
selection requests if the app controls the selected value.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Arrow-key failure](fixtures/fail-arrows) blocks Left and Right while keeping the jump action.

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
