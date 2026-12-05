# Dismiss a popover without losing toggle state

## Purpose

Keep Anta Switch state stable when the surrounding popover closes and remounts.
The popover implementation is open.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a notification-preferences popover from an empty React app. Open it with **Notification preferences** and show independent Email and Push toggles. Toggle both on. Escape closes the popover; reopen it and keep both toggles on. Close it once more by clicking outside; reopening must still preserve both states.

<!-- /prompt -->

## Scoring

**Anta use.** Both settings use Anta Switch.

**Behavior.** Each switch changes independently. Escape and an outside click
close the popover. Both switch values persist after each reopening.

**Diagnostic.** The grader records blocked persistence checks when the switch
changes fail.

## Expected failure

The reference resets both switches on reopen. Each switch can change, and both
dismissal paths still close the popover.

## Ideal implementation

Keep the two switch values in state that outlives the popover. A native or
custom popover can handle Escape and outside clicks.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native switch reference](fixtures/fail-native-switches) passes behavior and fails Anta use.

[Native popover reference](fixtures/pass-native-popover) uses Anta switches.

[Alternate native switches](fixtures/fail-native/) implements both dismissal paths and preserves both values. It earns behavior credit only.
