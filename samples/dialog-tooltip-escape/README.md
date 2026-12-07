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

**Anta use.** Open Settings and focus Help. Confirm that the open dialog uses
Anta Dialog and that Help's tooltip uses Anta Tooltip.

**Behavior.** Focus Help in the open Dialog. The first Escape hides the tooltip
and leaves Help focused. The second closes the Dialog and returns focus to the
opener.

## Expected failure

An app handler can close Settings on the first Escape. Closing Settings
also hides the tooltip and takes focus away from Help.

## Ideal implementation

Use registered controls and handle Escape at the open Tooltip before the Dialog
can dismiss. Let the second press close the modal and restore focus.

## Origin

The production origin is unknown. [Saved replay](../../LAB-JOURNAL.md#tooltip-lookup-before-interaction)

## Grader reference cases

[Reference failure](fixtures/fail-escape-precedence/) · [Reference pass](fixtures/pass/)

The [focus-mounted Tooltip](fixtures/pass-focus-mounted/) shares a wrapper with
Help and mounts after Help gains focus. The
[nested Help fixture](fixtures/pass-observed-source/) handles the first Escape in the app. The [original observed source](https://github.com/golergka/anta-benchmark/blob/06e385f80a3a0e86d23e3621b61065d29734c844/samples/dialog-tooltip-escape/fixtures/pass-observed-source/src/App.tsx) relies on the library for Escape precedence.

The [registration fixture](fixtures/fail/) skips element registration, and the
[missing components fixture](fixtures/fail-missing-both/) checks both
diagnostics. The [native interaction fixture](fixtures/fail-unrelated-anta/)
passes behavior while the Anta Dialog and Tooltip belong to a different
interaction.
