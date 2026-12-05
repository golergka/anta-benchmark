# Notification reset

## Purpose

Apply Anta Checkbox's controlled change request and keep the preview
synchronized when the form resets.

**Starter app.** The supplied code already uses Anta `Button` and `Checkbox`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Add a live notification status beside the checkbox. The Reset button must restore both the checkbox and the status to their initial enabled state.

<!-- /prompt -->

## Scoring

**Behavior**

- Starts enabled.
- Toggle updates preview.
- Reset restores the enabled state.

**Anta use.** The grader requires the registered Anta checkbox.

## Expected failure

The reference uses a post-change callback to control the Checkbox. It starts
enabled but never reaches the unchecked state required for the reset check.

## Ideal implementation

Apply the requested checked state and restore it on reset. An uncontrolled
Checkbox also works if the preview follows the actual state after interaction
and reset.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#grader-repairs)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Reset failure](fixtures/fail-reset/) toggles correctly and leaves the controlled state unchecked on
reset. [Callback variant](fixtures/fail-callback/) reads the current event target and has the same
post-change dependency as the reference failure.
