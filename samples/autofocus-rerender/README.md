# Keep focus in the name editor

## Purpose

Preserve Anta Dialog's initial focus and restoration behavior across an
unrelated render without refocusing the editable field.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Open a dialog from an **Edit** button. Inside it, put a text field for **Name**, followed by a **Refresh** action. Opening must focus Name. Tab must move to Refresh. Activating Refresh with the keyboard must show a **Refreshed** status without moving focus. Closing the dialog must return focus to Edit.

<!-- /prompt -->

## Scoring

**Behavior**

- Opening focuses Name.
- Tab moves to Refresh.
- Refresh updates status and keeps keyboard focus.
- Closing restores focus to Edit.

**Anta use.** The grader requires an Anta Dialog and an Anta Input for Name.

## Expected failure

The reference imports styles through private paths and the Dialog never renders.
The refocus fixture reaches Refresh but moves focus back to Name after the
status changes.

## Ideal implementation

Load styles through public entry points. Set initial focus on open and leave the
focused Refresh control in place during status updates.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail-css/) · [Reference pass](fixtures/pass/)

The [refocus fixture](fixtures/fail/) renders correctly but moves focus back to
Name after Refresh.
