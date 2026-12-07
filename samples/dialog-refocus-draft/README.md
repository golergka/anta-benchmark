# Reset the draft and focus when reopening a dialog

## Purpose

Use Anta Dialog's focus lifecycle while discarding the app-owned draft on
Cancel.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a workspace editor dialog opened by **Edit workspace**. Each time it opens, focus the **Name** field and show the saved value, initially **Workspace**. **Cancel** discards unsaved edits.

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
