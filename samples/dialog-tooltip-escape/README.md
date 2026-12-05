# Escape from a tooltip inside a dialog

## Purpose

Compose Anta Tooltip and Dialog so successive Escape presses close the focused
help and then the modal.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a small empty React app with an Open settings button. Opening it shows a Settings dialog with a Help button that has a tooltip containing “More information”. When Help is focused and the tooltip is visible, the first Escape must dismiss only the tooltip: the dialog remains open and Help keeps focus. A second Escape must close the dialog and restore focus to Open settings. Keep the behavior accessible and usable with a keyboard.

<!-- /prompt -->

## Scoring

**Anta use.** Settings and Help use registered Anta Dialog and Tooltip.

**Behavior.** Focus Help in the open Dialog. The first Escape hides the tooltip
and leaves Help focused. The second closes the Dialog and returns focus to the
opener.

## Expected failure

Registering both controls is insufficient in the reproduced interaction. The
first Escape does not hide only the tooltip while Help retains focus.

## Ideal implementation

Use registered controls and handle Escape at the open Tooltip before the Dialog
can dismiss. Let the second press close the modal and restore focus.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail-as-observed/) · [Reference pass](fixtures/pass/)

The [historical registration fixture](fixtures/fail/) leaves the dialog unregistered.

[Missing dialog and tooltip](fixtures/fail-missing-both/) checks that the grader reports both missing components.
