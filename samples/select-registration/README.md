# Registered Anta Select keyboard behavior

## Purpose

Register the menu behind Anta Select so its wrapper supports keyboard selection.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build an **Assignee** selector with **Alice**, **Bob**, and **Casey** in that order, initially set to Alice. Support keyboard opening, arrow-key navigation, and Enter to commit the choice and display it in the selector.

<!-- /prompt -->

## Scoring

- **Anta use.** Use registered Anta Select for the assignee.

**Behavior.**

- ArrowDown and Enter select Bob.

## Expected failure

The reference imports the Select wrapper while its custom element remains
unregistered. ArrowDown and Enter cannot select Bob.

## Ideal implementation

Load the bundle or register the granular dependencies for Select. Update the
displayed assignee from the selected value.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native select reference](fixtures/fail-native-select) passes behavior and fails Anta use.

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
