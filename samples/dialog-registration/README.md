# Focus Cancel in a delete confirmation

## Purpose

Set safe initial focus in a registered Anta Dialog and preserve its focus
restoration on dismissal.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

In an empty React app, build a Delete draft action that opens a confirmation dialog. Put initial keyboard focus on Cancel. Escape closes the dialog and restores focus to Delete draft. Clicking outside the dialog can also close it.

<!-- /prompt -->

## Scoring

**Anta use.** The confirmation is a registered Anta Dialog.

**Behavior.** Opening shows the modal and focuses Cancel. Escape closes it and
restores focus to Delete draft. An outside click also closes it.

## Expected failure

The registered Dialog opens and dismisses correctly, including focus
restoration. Initial focus lands on the container instead of Cancel. A separate
fixture omits registration.

## Ideal implementation

Open a registered Dialog and direct initial focus to Cancel. Apply the dismissal
request and let focus return to the opener.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail-focus/) · [Reference pass](fixtures/pass/)

The [unregistered fixture](fixtures/fail/) fails to open the modal at all.
