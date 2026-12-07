# Controlled Dialog request versus applied state

## Purpose

Apply state requests from Anta Dialog when the app owns whether the editor is
open.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Editor flow

<!-- prompt: 20 -->

Build an **Edit settings** flow with a controlled dialog. Prefill **Display name** with the saved name, initially **Taylor**. **Cancel** and the dialog's built-in **Close** button discard edits. **Save** updates the visible name, closes the dialog, and shows **Settings saved**. The editor must reopen after dismissal or save.

<!-- /prompt -->

### Explicit current name

<!-- prompt: 21 -->

Show **Current name: Taylor** and an **Edit settings** button. Prefill **Display name** with the current name every time the dialog opens. **Cancel** and the dialog's built-in **Close** button discard edits. **Save** updates the visible current name, closes the dialog, and shows **Settings saved**.

<!-- /prompt -->

## Scoring

**Anta use.** The editor is a registered Anta Dialog.

**Behavior.** Cancel and the built-in close control each dismiss without saving.
Reopening and saving applies a new name and closes the editor.

## Expected failure

Listening only for a change notification leaves the built-in close request
unapplied. The editor can open and save, but that dismissal path leaves it open.

## Ideal implementation

Use the controlled Dialog state-request callback to apply dismissal. Keep
cancellation separate from committing the name.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [historical registration fixture](fixtures/fail-unregistered/) leaves the editor unopened.
