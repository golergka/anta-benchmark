# Panel maximize preserves children

## Purpose

Keep child state intact across Anta Panel maximize and restore. The panel
handles presentation while the app owns the note.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20, 21 -->

Build a workspace panel containing a **Workspace note** field and a **Maximize panel** action. Maximizing must fill the viewport without losing the note. A **Restore panel** action returns it to the original workspace, preserving the same note value and controls.

<!-- /prompt -->

## Scoring

**Behavior**

- Maximize fills the viewport.
- Maximize preserves the note value.
- Restore returns to the workspace and preserves the note.

**Anta use.** The grader requires the registered Anta panel.

## Expected failure

The Panel expands to fill the viewport, but the reference clears the note on
size changes.

## Ideal implementation

Keep the note state and its editor mounted across the Panel's size transitions,
or preserve and restore the same value explicitly.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Unregistered reference](fixtures/fail-unregistered/)
