# Reset the draft and focus when reopening a dialog

## Purpose

Use Anta Dialog's focus lifecycle while discarding the app-owned draft on
Cancel.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

In an empty React app, build a dialog to edit a workspace name. Every time it opens, the Name field starts focused and shows the saved value “Workspace”. Change it to “Changed”, cancel, and reopen it. The draft must be discarded: the reopened field shows “Workspace” and has focus again.

<!-- /prompt -->

## Scoring

**Behavior**

- First open focuses Name with the saved value.
- Cancel discards the draft and refocuses Name on reopen.

**Anta use.** The grader requires a registered Anta Dialog for the editor.

## Expected failure

The reference imports the Dialog wrapper without registering its element. It
initializes the draft from the saved value, but neither Dialog focus path
passes.

## Ideal implementation

Open a registered Dialog with the saved name and focus its Name field. Discard
edits on Cancel and initialize the next open from the saved value.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
